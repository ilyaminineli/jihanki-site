#!/usr/bin/env bash
# Replace the default branch history with one root commit, preserving the exact
# current tracked snapshot. Untracked/ignored files are deliberately NOT added.
# Run from Git Bash in the repository root: bash reset_github_history.sh

set -Eeuo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
CYAN='\033[0;36m'
RESET='\033[0m'
TEMP_BRANCH=''
PUSH_SUCCEEDED=0

info() { printf "${CYAN}[INFO]${RESET} %s\n" "$*"; }
ok()   { printf "${GREEN}[OK]${RESET} %s\n" "$*"; }
warn() { printf "${YELLOW}[WARN]${RESET} %s\n" "$*"; }
fail() { printf "${RED}[ERROR]${RESET} %s\n" "$*" >&2; }

rollback_temp_branch() {
    local current
    current="$(git branch --show-current 2>/dev/null || true)"
    if [[ "$current" == "$TEMP_BRANCH" ]]; then
        git checkout "$TARGET_BRANCH" >/dev/null 2>&1 || true
    fi
    if git show-ref --verify --quiet "refs/heads/$TEMP_BRANCH"; then
        git branch -D "$TEMP_BRANCH" >/dev/null 2>&1 || true
    fi
}

on_error() {
    local code=$?
    fail "Command failed at line ${BASH_LINENO[0]:-unknown} (exit ${code})."
    if [[ "${PUSH_SUCCEEDED:-0}" != "1" ]]; then
        warn "GitHub has not been rewritten. Attempting to restore the original local branch."
        rollback_temp_branch
    else
        warn "The GitHub push succeeded. Do not reset or force-push again blindly. Check main on GitHub first."
    fi
    exit "$code"
}
trap on_error ERR

# Locate repository and require Git Bash / Bash.
if ! ROOT="$(git rev-parse --show-toplevel 2>/dev/null)"; then
    fail "Run this script from inside a Git repository."
    exit 1
fi
cd "$ROOT"

REMOTE="${REMOTE_NAME:-origin}"
TARGET_BRANCH="${TARGET_BRANCH:-main}"
CURRENT_BRANCH="$(git branch --show-current)"

if [[ -z "$CURRENT_BRANCH" ]]; then
    fail "Detached HEAD. Check out the main branch first."
    exit 1
fi
if [[ "$CURRENT_BRANCH" != "$TARGET_BRANCH" ]]; then
    fail "You are on '$CURRENT_BRANCH', not '$TARGET_BRANCH'. No changes made."
    exit 1
fi
if ! git remote get-url "$REMOTE" >/dev/null 2>&1; then
    fail "Remote '$REMOTE' does not exist."
    exit 1
fi

UPSTREAM="$(git rev-parse --abbrev-ref --symbolic-full-name '@{u}' 2>/dev/null || true)"
if [[ "$UPSTREAM" != "$REMOTE/$TARGET_BRANCH" ]]; then
    fail "Expected upstream '$REMOTE/$TARGET_BRANCH'; found '${UPSTREAM:-none}'."
    exit 1
fi

printf '\n'
printf '%s\n' '============================================================'
printf '%s\n' '  GITHUB HISTORY RESET — ORPHAN BRANCH METHOD'
printf '%s\n' '============================================================'
printf 'Repository: %s\n' "$ROOT"
printf 'Remote:     %s\n' "$REMOTE"
printf 'Branch:     %s\n' "$TARGET_BRANCH"
printf 'Local commits currently reachable from branch: %s\n' "$(git rev-list --count "$TARGET_BRANCH")"

# Only proceed from a clean tracked working tree. Untracked files are allowed,
# but will be left untouched and excluded from the new commit.
if ! git diff --quiet; then
    fail "Tracked working-tree modifications detected. Commit or stash them first."
    exit 1
fi
if ! git diff --cached --quiet; then
    fail "Staged changes detected. Commit or unstage them first."
    exit 1
fi

UNTRACKED="$(git ls-files --others --exclude-standard || true)"
if [[ -n "$UNTRACKED" ]]; then
    warn "Untracked files exist. They will remain on disk and will NOT be added to the new commit:"
    printf '%s\n' "$UNTRACKED" | sed -n '1,25p'
    if [[ "$(printf '%s\n' "$UNTRACKED" | wc -l | tr -d ' ')" -gt 25 ]]; then
        warn "Additional untracked paths omitted from this preview."
    fi
fi

# Fetch and verify that local main is exactly the current remote main.
info "Fetching '$REMOTE' and pruning stale remote-tracking references..."
git fetch "$REMOTE" --prune
LOCAL_HEAD="$(git rev-parse "refs/heads/$TARGET_BRANCH")"
REMOTE_TRACKING_REF="refs/remotes/$REMOTE/$TARGET_BRANCH"
if ! git show-ref --verify --quiet "$REMOTE_TRACKING_REF"; then
    fail "Remote-tracking branch '$REMOTE/$TARGET_BRANCH' was not found."
    exit 1
fi
REMOTE_HEAD="$(git rev-parse "$REMOTE_TRACKING_REF")"
if [[ "$LOCAL_HEAD" != "$REMOTE_HEAD" ]]; then
    fail "Local main and origin/main are not identical. Synchronise them before rewriting."
    printf 'Local:  %s\nRemote: %s\n' "$LOCAL_HEAD" "$REMOTE_HEAD"
    exit 1
fi

# This script is intentionally conservative: other remote branches or tags can
# keep old history reachable on GitHub, so do not rewrite until reviewed.
REMOTE_HEADS="$(git ls-remote --heads "$REMOTE" | awk '{print $2}' | sort || true)"
if [[ "$REMOTE_HEADS" != "refs/heads/$TARGET_BRANCH" ]]; then
    fail "Remote has branches other than '$TARGET_BRANCH' (or could not be read)."
    printf '%s\n' "$REMOTE_HEADS"
    fail "Review additional branches before continuing; they may retain old history."
    exit 1
fi
REMOTE_TAGS="$(git ls-remote --tags "$REMOTE" | awk '{print $2}' | sort -u || true)"
if [[ -n "$REMOTE_TAGS" ]]; then
    fail "Remote tags exist and may keep old commits reachable. Remove/review them separately first."
    printf '%s\n' "$REMOTE_TAGS"
    exit 1
fi

# Keep the procedure limited to one local branch too.
LOCAL_BRANCHES="$(git for-each-ref --format='%(refname:short)' refs/heads | sort || true)"
if [[ "$LOCAL_BRANCHES" != "$TARGET_BRANCH" ]]; then
    fail "Additional local branches exist. Review them before this one-branch reset."
    printf '%s\n' "$LOCAL_BRANCHES"
    exit 1
fi

# Check GitHub CLI for open PRs when available; lack of gh does not block the reset.
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    REPO_SLUG="$(git config --get remote."$REMOTE".url | sed -E 's#^(https://github.com/|git@github.com:)##; s#\.git$##')"
    OPEN_PRS="$(gh pr list --repo "$REPO_SLUG" --state open --json number --jq 'length' 2>/dev/null || echo unknown)"
    if [[ "$OPEN_PRS" != "0" ]]; then
        fail "Open pull requests were reported (${OPEN_PRS}). Review them before rewriting."
        exit 1
    fi
else
    warn "GitHub CLI is unavailable or unauthenticated; open PR status was not rechecked locally."
fi

OLD_TREE="$(git rev-parse "$LOCAL_HEAD^{tree}")"
STAMP="$(date +%Y%m%d-%H%M%S)"
TEMP_BRANCH="history-reset-$STAMP"
PARENT_DIR="$(dirname "$ROOT")"
REPO_NAME="$(basename "$ROOT")"
BACKUP="$PARENT_DIR/${REPO_NAME}-before-history-reset-${STAMP}.bundle"
BACKUP_REF_ROOT="refs/backup/history-reset-$STAMP"
PUSH_SUCCEEDED=0

if [[ -e "$BACKUP" ]]; then
    fail "Backup file already exists: $BACKUP"
    exit 1
fi

printf '\n'
warn "This will replace the entire commit history of '$REMOTE/$TARGET_BRANCH' with ONE new root commit."
warn "The exact current tracked tree will be preserved. Untracked and ignored files will not be added."
warn "An external Git bundle backup will be created at: $BACKUP"
printf '\nType exactly RESET-HISTORY to continue: '
read -r CONFIRM
if [[ "$CONFIRM" != "RESET-HISTORY" ]]; then
    info "Cancelled. No history was changed."
    exit 0
fi

# Add temporary refs for dangling commits so they are included in the bundle too.
info "Preserving dangling commits in the external backup..."
DANGLING_COMMITS="$(git fsck --full --no-reflogs --dangling 2>/dev/null | awk '$2 == "commit" {print $3}' || true)"
if [[ -n "$DANGLING_COMMITS" ]]; then
    while IFS= read -r SHA; do
        [[ -n "$SHA" ]] || continue
        git update-ref "$BACKUP_REF_ROOT/dangling/$SHA" "$SHA"
    done <<< "$DANGLING_COMMITS"
fi

info "Creating and verifying external Git bundle..."
git bundle create "$BACKUP" --all
git bundle verify "$BACKUP"
ok "Backup verified: $BACKUP"

# Remove temporary refs after they have been captured in the bundle.
while IFS= read -r REF; do
    [[ -n "$REF" ]] && git update-ref -d "$REF"
done < <(git for-each-ref --format='%(refname)' "$BACKUP_REF_ROOT")

# Critical: use 'git checkout --orphan' (not 'git switch --orphan').
# checkout --orphan leaves the current tracked snapshot staged as new files.
info "Creating orphan branch with the existing tracked snapshot..."
git checkout --orphan "$TEMP_BRANCH"

# Do NOT run git add -A here. The orphan checkout has already staged the
# tracked snapshot. Running add -A could accidentally include user-created files.
STAGED_TREE="$(git write-tree)"
if [[ "$STAGED_TREE" != "$OLD_TREE" ]]; then
    fail "Staged snapshot differs from the previous HEAD tree. Aborting before push."
    printf 'Expected tree: %s\nActual tree:   %s\n' "$OLD_TREE" "$STAGED_TREE"
    rollback_temp_branch
    exit 1
fi

info "Creating the single initial commit..."
git -c commit.gpgsign=false commit -m "Initial commit: clean repository baseline"
NEW_COMMIT="$(git rev-parse HEAD)"
NEW_TREE="$(git rev-parse "$NEW_COMMIT^{tree}")"
PARENTS="$(git rev-list --parents -n 1 "$NEW_COMMIT" | awk '{$1=""; sub(/^ /, ""); print}')"
if [[ "$NEW_TREE" != "$OLD_TREE" || -n "$PARENTS" ]]; then
    fail "New commit verification failed (tree mismatch or commit has a parent)."
    rollback_temp_branch
    exit 1
fi
ok "New root commit created: $NEW_COMMIT"

info "Force-pushing the new root commit with a lease against the old remote SHA..."
if ! git push "--force-with-lease=refs/heads/$TARGET_BRANCH:$REMOTE_HEAD" \
    "$REMOTE" "$TEMP_BRANCH:refs/heads/$TARGET_BRANCH"; then
    fail "Push rejected. The remote branch was not replaced. Restoring local main."
    rollback_temp_branch
    exit 1
fi
PUSH_SUCCEEDED=1
ok "GitHub main has been replaced."

# Move local main to the new commit, then return to it.
info "Updating the local main branch..."
git branch -f "$TARGET_BRANCH" "$NEW_COMMIT"
git checkout "$TARGET_BRANCH"
git branch -D "$TEMP_BRANCH"
git branch --set-upstream-to="$REMOTE/$TARGET_BRANCH" "$TARGET_BRANCH" >/dev/null

git fetch "$REMOTE" --prune

# The bundle is now the recovery copy. Expire local reflogs and prune unreachable
# objects so the local repository is compact too. This does not erase GitHub's
# server-side caches, forks, or hidden pull-request refs.
info "Pruning old local history (external bundle remains available)..."
git reflog expire --expire=now --all
git gc --prune=now

printf '\n'
printf '%s\n' '============================================================'
printf '%s\n' '  HISTORY RESET COMPLETE'
printf '%s\n' '============================================================'
printf 'Local main commits:  %s\n' "$(git rev-list --count "$TARGET_BRANCH")"
printf 'Remote main commits: %s\n' "$(git rev-list --count "$REMOTE/$TARGET_BRANCH")"
printf 'New root commit:     %s\n' "$NEW_COMMIT"
printf 'Backup bundle:       %s\n' "$BACKUP"
printf '\n'
git status --short --branch
git count-objects -vH
printf '\n'
warn "Keep the .bundle backup until you have verified the repository on GitHub and from a fresh clone."
warn "Old commits may remain on GitHub through hidden PR refs, forks, or cached objects; this resets the visible main branch history."
