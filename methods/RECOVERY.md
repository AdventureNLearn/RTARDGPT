# Recover without losing work

**Skip when** — Nothing changed and there is no interrupted or risky operation.

1. Before a risky change, identify the last known good version, a safe copy, the permitted scope and the condition for stopping. Practice restoration on disposable material.
2. After interruption, pause new writes. Compare intended and observed state at each end. Record what completed, what failed and what is uncertain.
3. If a retry might duplicate an effect, find a receipt or confirm actual state first. Preserve intervening edits. Restore only the affected portion with authority.
4. Recheck the failing case and one neighboring case. If recovery cannot be verified, keep both versions and explain the remaining risk.

**Useful result** — A recovery point, observed state, repair evidence and a prevention check.
