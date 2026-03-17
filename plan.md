# Implementation Plan: Stitch Agent Skill

## Goal
Create a self-contained agent skill that leverages the Stitch SDK to allow agents to generate and iterate on UI designs programmatically.

## Architecture
- **Skill Location**: `.agents/skills/stitch/` (local to project)
- **Bridge Script**: `scripts/stitch.ts` (CLI wrapper for the Stitch MCP Tool Client)
- **Subagent**: "Stitch Specialist" (configured in `SKILL.md`)

## Tasks
1. [x] **Scaffold Skill Directory**: Create `.agents/skills/stitch/scripts/`.
2. [x] **Setup Environment**: Initialize `package.json` and install `@google/stitch-sdk` and `tsx` locally in the skill folder.
3. [x] **Implement Bridge Script**: Write `stitch.ts` to provide a stateless CLI interface for Stitch tools.
4. [x] **Write Skill Instructions**: Create `SKILL.md` with subagent templates and procedural instructions.
5. [x] **Verification**: Run a test design generation and extract HTML to local workspace. (Verified bridge execution; functional verification requires valid API Key).

## Success Criteria
- Agent can successfully call the `stitch` skill to generate a UI component.
- The resulting HTML is correctly extracted and saved to the user's project directory.
- No global dependencies or manual configuration required beyond setting `STITCH_API_KEY`.
