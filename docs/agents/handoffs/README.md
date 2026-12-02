# Persistent Agent Handoffs

This directory contains exactly one current handoff per specialist role:

- [Systems Engineer](systems-engineer.md)
- [QA Engineer](qa-engineer.md)
- [Game Designer](game-designer.md)
- [Sound Designer](sound-designer.md)
- [Web Developer](web-developer.md)

Each specialist owns and updates only their own file. The handoff is a concise operational snapshot, not a historical activity log.

Every update must record the branch and full base HEAD SHA, resulting commit SHA, changed paths, stable Feature IDs, exact player access route (or “not player-facing”), implementation/integration status, tests actually run, verification level, known limitations and dependencies.

Previous-round handoffs and detailed role reports belong in `docs/agents/reports/<role>/`. They must not be mistaken for the current handoff. The Integration Coordinator reads all five current handoffs and reconciles them with the actual branch before updating the shared Work Board and Feature Registry.
