#!/usr/bin/env bash
# ELI LAB STUDIO — Git repository audit and maintenance
# Designed for Git Bash on Windows, macOS, and Linux.
# Routine options do not delete working files or rewrite commit history.

set -u

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RESET='\033[0m'

line() { printf '%s\n' '============================================================'; }
header() { printf '\n'; line; printf '  %s\n' "$1"; line; }
ok() { printf "${GREEN}[OK]${RESET} %s\n" "$1"; }
warn() { printf "${YELLOW}[WARN]${RESET} %s\n" "$1"; }
fail() { printf "${RED}[ERROR]${RESET} %s\n" "$1" >&2; }
pause_enter() { printf '\nPress Enter to continue...'; read -r _; }

repo_root() {
  git rev-parse --show-toplevel 2>/dev/null
}

require_repo() {
  if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    fail "This directory is not inside a Git repository. Open Git Bash in the repository folder."
    return 1
  fi
}

show_lfs() {
  if command -v git-lfs >/dev/null 2>&1; then
    printf '\nGit LFS tracked files:\n'
    git lfs ls-files || warn "Could not list Git LFS files."
    printf '\nGit LFS prune preview (no deletion):\n'
    git lfs prune --dry-run --verbose || warn "Git LFS prune preview could not complete."
  else
    printf '\nGit LFS is not installed; skipping LFS checks.\n'
  fi
}

show_github() {
  if ! command -v gh >/dev/null 2>&1; then
    printf '\nGitHub CLI (gh) is not installed; skipping GitHub-side reports.\n'
    return
  fi
  if ! gh auth status >/dev/null 2>&1; then
    warn "GitHub CLI is installed but not authenticated. Run: gh auth login"
    return
  fi
  printf '\nGitHub releases:\n'
  gh release list --limit 100 || warn "Could not list releases."
  printf '\nOpen pull requests:\n'
  gh pr list --state open --limit 100 || warn "Could not list pull requests."
  printf '\nGitHub Actions caches:\n'
  gh cache list --limit 100 || warn "Could not list Actions caches (your gh version may not support this command)."
  printf '\nRecent GitHub Actions runs:\n'
  gh run list --limit 20 || warn "Could not list Actions runs."
}

audit_repo() {
  require_repo || return 1
  local root branch count
  root="$(repo_root)"
  branch="$(git branch --show-current 2>/dev/null || true)"
  header "REPOSITORY AUDIT — $root"

  printf '\n[1] Working tree and current branch\n'
  git status --short --branch
  printf '\n[2] Configured remotes\n'
  git remote -v

  printf '\n[3] Fetch and prune stale remote-tracking references\n'
  git fetch --all --prune || warn "Fetch/prune reported an error; inspect the output above."

  printf '\n[4] Branches and upstream tracking\n'
  git branch -avv
  printf '\nMerged local branches (review; not deleted):\n'
  git branch --merged

  printf '\n[5] Tags\n'
  git tag --list

  printf '\n[6] Commit and object counts\n'
  count="$(git rev-list --all --count 2>/dev/null || printf 'unknown')"
  printf 'Reachable commits across local refs: %s\n' "$count"
  git count-objects -vH

  printf '\n[7] Repository integrity\n'
  git fsck --full
  printf '\nUnreachable/dangling commits (inspect before any pruning):\n'
  git fsck --full --no-reflogs 2>&1 | grep -E 'dangling commit|unreachable commit' || true

  printf '\n[8] Ignored and untracked files preview (NOT deleted)\n'
  git clean -ndx
  warn "Do NOT run git clean -fdx blindly: this preview may include samples, scripts, environments, and other valuable local assets."

  printf '\n[9] Submodules\n'
  git submodule status
  printf '\n[10] Git LFS\n'
  show_lfs

  printf '\n[11] Historical file-size analysis\n'
  if command -v git-filter-repo >/dev/null 2>&1; then
    git filter-repo --analyze || warn "git-filter-repo analysis did not complete."
    printf 'Analysis reports are normally written under the Git directory: filter-repo/analysis/\n'
  else
    printf 'git-filter-repo is not installed; skipping history analysis.\n'
    printf 'Optional install: pipx install git-filter-repo\n'
  fi

  printf '\n[12] GitHub-side reports\n'
  show_github

  header "AUDIT FINISHED"
  printf 'Repository: %s\nBranch: %s\nCommits across refs: %s\n' "$root" "${branch:-DETACHED HEAD}" "$count"
}

safe_maintenance() {
  require_repo || return 1
  header "SAFE LOCAL MAINTENANCE"
  printf 'This option fetches/prunes remote-tracking refs, runs normal Git garbage collection, and verifies integrity.\n'
  printf 'It does NOT delete untracked/ignored working files and does NOT rewrite branch history.\n\n'
  read -r -p "Type MAINTAIN to continue: " confirm
  if [[ "$confirm" != "MAINTAIN" ]]; then
    printf 'Cancelled.\n'
    return 0
  fi

  printf '\n[1/4] Fetching all remotes and pruning stale remote-tracking refs\n'
  git fetch --all --prune || warn "Fetch/prune reported an error."

  printf '\n[2/4] Running normal Git garbage collection\n'
  git gc || warn "git gc reported an error."

  printf '\n[3/4] Verifying repository integrity\n'
  git fsck --full || warn "git fsck reported issues; inspect its output."

  printf '\n[4/4] Final storage and status\n'
  git count-objects -vH
  git status --short --branch
  ok "Safe maintenance completed. No working files were intentionally removed."
}

compact_history() {
  require_repo || return 1
  header "DESTRUCTIVE HISTORY COMPACTION — ONE ROOT COMMIT"
  warn "This replaces the selected branch history with one new initial commit. It does not reduce the number of current project files."
  warn "The external bundle is a recovery backup. GitHub may retain old objects in pull-request refs, forks, caches, or server-side storage."

  local root branch upstream remote remote_branch old_head remote_head tree new_commit stamp name parent_dir backup backup_ns
  root="$(repo_root)"
  branch="$(git branch --show-current 2>/dev/null || true)"

  if [[ -z "$branch" ]]; then
    fail "Detached HEAD. Switch to the branch you intend to rewrite first."
    return 1
  fi

  upstream="$(git rev-parse --abbrev-ref --symbolic-full-name '@{u}' 2>/dev/null || true)"
  if [[ -z "$upstream" || "$upstream" == "@{u}" ]]; then
    fail "Current branch has no configured upstream. Aborting."
    return 1
  fi
  remote="${upstream%%/*}"
  remote_branch="${upstream#*/}"

  if [[ "$remote_branch" == "$upstream" ]]; then
    fail "Could not parse upstream '$upstream'. Aborting."
    return 1
  fi

  printf 'Repository: %s\nBranch: %s\nUpstream: %s\nCurrent commits: %s\n' \
    "$root" "$branch" "$upstream" "$(git rev-list --count HEAD)"

  # Require a clean worktree, but allow this exact maintenance script to be
  # untracked inside the repository. It is not part of HEAD^{tree}, so it will
  # not be included in the replacement snapshot. Every other untracked file,
  # plus all staged/unstaged tracked changes, still blocks the rewrite.
  local script_abs script_rel status_line status_code status_path dirty_status
  script_abs="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)/$(basename -- "${BASH_SOURCE[0]}")"
  script_rel=""
  case "$script_abs" in
    "$root"/*) script_rel="${script_abs#"$root"/}" ;;
  esac

  dirty_status=""
  while IFS= read -r status_line; do
    [[ -z "$status_line" ]] && continue
    status_code="${status_line:0:2}"
    status_path="${status_line:3}"

    # Git may quote unusual paths. This exact comparison handles the normal
    # repo_maintenance.sh filename used by this toolkit.
    if [[ "$status_code" == "??" && -n "$script_rel" && "$status_path" == "$script_rel" ]]; then
      continue
    fi
    dirty_status+="$status_line"$'\n'
  done < <(git status --porcelain --untracked-files=all)

  if [[ -n "$dirty_status" ]]; then
    fail "Working tree has other tracked changes or untracked files. Resolve them before rewriting history."
    printf '%s\n' "$dirty_status"
    return 1
  fi

  if [[ -n "$script_rel" ]]; then
    ok "Ignoring this untracked maintenance script only: $script_rel"
  fi

  printf '\nIgnored files are not included in the new commit and will not be deleted. Check them separately before proceeding.\n'
  printf 'Ignored-file preview:\n'
  git clean -ndX

  # Fetch exact remote state, then require local HEAD == remote tracking HEAD.
  git fetch "$remote" --prune || { fail "Fetch failed."; return 1; }
  old_head="$(git rev-parse HEAD)"
  remote_ref="refs/remotes/$remote/$remote_branch"
  remote_head="$(git rev-parse "$remote_ref" 2>/dev/null || true)"
  if [[ -z "$remote_head" || "$old_head" != "$remote_head" ]]; then
    fail "Local HEAD does not exactly match the upstream branch. Synchronise/review first; refusing to overwrite remote work."
    printf 'Local:  %s\nRemote: %s\n' "$old_head" "${remote_head:-NOT FOUND}"
    return 1
  fi

  # Require this to be the only local branch, tag, and remote-tracking branch.
  local other_local other_tags other_remote other_refs
  other_local="$(git for-each-ref --format='%(refname:short)' refs/heads | grep -Fvx "$branch" || true)"
  other_tags="$(git tag --list)"
  other_remote="$(git for-each-ref --format='%(refname:short)' "refs/remotes/$remote" | grep -Fvx "$upstream" | grep -Fvx "$remote/HEAD" || true)"
  if [[ -n "$other_local" || -n "$other_tags" || -n "$other_remote" ]]; then
    fail "Other local branches, tags, or remote-tracking branches exist. This conservative script will not rewrite until you review them."
    printf '\nOther local branches:\n%s\nTags:\n%s\nOther remote-tracking refs:\n%s\n' \
      "${other_local:-none}" "${other_tags:-none}" "${other_remote:-none}"
    return 1
  fi

  # Refuse extra refs such as stash/notes/replace refs, which could preserve or complicate old history.
  other_refs="$(git for-each-ref --format='%(refname)' | grep -Ev \
    "^refs/heads/$(printf '%s' "$branch" | sed 's/[][\\.^$*+?{}|()]/\\&/g')$|^refs/remotes/$(printf '%s' "$remote" | sed 's/[][\\.^$*+?{}|()]/\\&/g')/$(printf '%s' "$remote_branch" | sed 's/[][\\.^$*+?{}|()]/\\&/g')$|^refs/remotes/$(printf '%s' "$remote" | sed 's/[][\\.^$*+?{}|()]/\\&/g')/HEAD$" || true)"
  if [[ -n "$other_refs" ]]; then
    fail "Additional Git refs exist. Inspect before rewriting:"
    printf '%s\n' "$other_refs"
    return 1
  fi

  # If gh is available and authenticated, block open PRs. Otherwise require manual review.
  if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    local open_prs
    open_prs="$(gh pr list --state open --json number --jq 'length' 2>/dev/null || true)"
    if [[ "$open_prs" =~ ^[0-9]+$ ]] && (( open_prs > 0 )); then
      fail "$open_prs open pull request(s) detected. Close or resolve them and review their branches before rewriting."
      return 1
    fi
  else
    warn "GitHub CLI is unavailable or not authenticated. You must manually verify there are no open PRs or collaborators depending on this history."
  fi

  printf '\nThis will replace the GitHub branch history. Collaborators will need to re-clone or carefully reset their clones.\n'
  printf 'It will NOT delete GitHub releases, pull-request conversations, forks, or Actions caches.\n\n'
  read -r -p "Type REWRITE-HISTORY to continue: " confirm
  if [[ "$confirm" != "REWRITE-HISTORY" ]]; then
    printf 'Cancelled.\n'
    return 0
  fi

  # Create temporary refs for dangling commits so the bundle includes them.
  stamp="$(date +%Y%m%d-%H%M%S)"
  name="$(basename "$root")"
  parent_dir="$(dirname "$root")"
  backup="$parent_dir/${name}-history-backup-${stamp}.bundle"
  backup_ns="refs/history-backup-$stamp"

  printf '\n[1/5] Preserving dangling commits as temporary backup refs\n'
  while IFS= read -r hash; do
    [[ -n "$hash" ]] || continue
    git update-ref "$backup_ns/dangling/$hash" "$hash" || {
      fail "Could not preserve dangling commit $hash."
      return 1
    }
  done < <(git fsck --full --no-reflogs 2>/dev/null | awk '$1 == "dangling" && $2 == "commit" {print $3}')

  printf '\n[2/5] Creating and verifying external Git bundle\n'
  if ! git bundle create "$backup" --all; then
    fail "Bundle creation failed. No branch rewrite was performed."
    return 1
  fi
  if ! git bundle verify "$backup"; then
    fail "Bundle verification failed. No branch rewrite was performed. Backup file retained at: $backup"
    return 1
  fi
  ok "Verified recovery bundle: $backup"

  # Remove temporary refs only after successful backup; bundle keeps their commits.
  while IFS= read -r ref; do
    [[ -n "$ref" ]] && git update-ref -d "$ref"
  done < <(git for-each-ref --format='%(refname)' "$backup_ns")

  printf '\n[3/5] Creating new root commit from the current tracked tree\n'
  tree="$(git rev-parse 'HEAD^{tree}')"
  new_commit="$(printf '%s\n' 'Initial snapshot: consolidated repository history' | git commit-tree "$tree")" || {
    fail "Could not create replacement commit. Backup: $backup"
    return 1
  }
  printf 'New commit: %s\n' "$new_commit"

  printf '\n[4/5] Updating local branch and pushing with a lease\n'
  if ! git update-ref "refs/heads/$branch" "$new_commit" "$old_head"; then
    fail "Could not update local branch. Backup: $backup"
    return 1
  fi

  if ! git push --force-with-lease="refs/heads/$remote_branch:$remote_head" \
      "$remote" "$new_commit:refs/heads/$remote_branch"; then
    git update-ref "refs/heads/$branch" "$old_head" "$new_commit"
    fail "Push failed; original local branch pointer was restored. Backup: $backup"
    return 1
  fi

  printf '\n[5/5] Refreshing refs and pruning local unreachable history\n'
  if ! git fetch "$remote" --prune; then
    warn "Push succeeded, but fetch/prune failed. Do not run further cleanup until you inspect the repository."
    printf 'Backup: %s\n' "$backup"
    return 1
  fi
  git reflog expire --expire=now --all
  git gc --prune=now

  printf '\nFinal integrity check:\n'
  git fsck --full
  printf '\nFinal commit count across refs: %s\n' "$(git rev-list --all --count)"
  git count-objects -vH
  git status --short --branch
  ok "History rewrite completed for $remote/$remote_branch."
  printf 'Keep the recovery bundle safely outside the repository: %s\n' "$backup"
  warn "GitHub may retain old objects through PR refs, forks, caches, or server-side retention. This operation does not guarantee immediate server storage reduction."
}

main_menu() {
  require_repo || exit 1
  while true; do
    header "ELI LAB STUDIO — REPOSITORY TOOLKIT"
    printf 'Repository: %s\n' "$(repo_root)"
    printf '\n'
    printf '  1) Full audit (read-only diagnostics except fetch/prune and filter-repo analysis)\n'
    printf '  2) Safe local maintenance (fetch, gc, fsck; no file/history deletion)\n'
    printf '  3) Compact current branch to ONE commit (destructive; guarded; ignores only this script if untracked)\n'
    printf '  4) Exit\n\n'
    read -r -p 'Choose an option [1-4]: ' choice
    case "$choice" in
      1) audit_repo; pause_enter ;;
      2) safe_maintenance; pause_enter ;;
      3) compact_history; pause_enter ;;
      4) printf 'Bye.\n'; break ;;
      *) warn "Invalid choice."; pause_enter ;;
    esac
  done
}

main_menu "$@"
