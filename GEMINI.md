# Project Instructions (GEMINI.md)

This project follows the **LLM Wiki style folder agent structure** for the **VELOCITY** premium tech boutique.

## Core Mandates

- **Wiki First:** Every major architectural decision, feature implementation, or bug discovery must be documented in the `wiki/` directory.
- **Log Everything:** All significant agent actions (ingestion of new info, major edits) should be summarized in `log.md`.
- **Source of Truth:** The code is the ultimate truth, but the `wiki/` serves as the compiled mental model of the codebase.

## Directory Structure

- `raw/`: Immutable source material (research, third-party docs, legacy notes).
- `wiki/`: Agent-owned compiled knowledge (entities, concepts, architecture).
- `docs/`: Standard project documentation for human consumption.
- `index.md`: The master catalog and entry point.
- `log.md`: Chronological record of agent actions.

## Workflow

1. **Ingest:** When encountering new information or requirements, place the source in `raw/` and summarize it in the wiki.
2. **Compile:** Update `wiki/` entries to reflect changes in the codebase.
3. **Link:** Use `[[wikilinks]]` to interlink concepts and entities.
