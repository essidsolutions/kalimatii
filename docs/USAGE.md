# Copilot cost controls
Use the lowest-cost available model capable of the task. S suits focused writing or styling, M a standard coding model, L a coding model with stronger reasoning for architecture, privacy or cross-feature work. Escalate only after identifying a specific problem. Record the selected model as displayed.

| Size | Suggested input + output token checkpoint per run |
|---|---:|
| S | 4,000 |
| M | 8,000 |
| L | 14,000 |

These are planning checkpoints, not predictions, enforced limits or billing conversions. Respect explicitly configured spending limits. With no visible meter, record NA and keep working. At each checkpoint reduce context, log progress and continue. After two failed repair attempts isolate the issue per AGENTS.md. Never skip validation to claim completion.

## Record each run privately
1. Copy docs/usage-template.csv to usage.local.csv at the repo root. Append one row per run, including retries. Keep the template empty.
2. Record UTC date, task, run ID and model. Capture before and after readings for the same provider meter when available. Use a delta only for isolated sessions without other usage or resets. Record source and unit. Never equate requests, credits, tokens or money.
3. Enter actual input and output tokens if shown. Sum them only when both are known, or use the reported total directly. Use NA for missing fields, never zero unless measured. Record actual cost only when reported with currency. No account IDs or screenshots.
4. In a spreadsheet group by task and model, sum numeric totals separately by unit and currency, count NA rows and flag partial coverage. Compare each run with its checkpoint before continuing. Never extrapolate missing usage.

## Context discipline
Reuse the active session and compact context at checkpoints. Read targeted files and short error excerpts only. Reuse existing scripts. No full scans, raw log dumps or agent loops. Keep the final report under 150 words plus essential blockers. If the host ends the run, resume from the handoff.
