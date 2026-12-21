# Check the result in context

**Skip when** — There is no claim of completion or performance to evaluate yet.

1. Before evaluation, write down the exact artifact, expected outcome, environment, realistic scale and a failure example. Choose separate checks for completeness, behavior and user value.
2. Inspect the relevant version. An empty test list is untested. Distinguish a design, an inspected implementation, an observed run and an independently repeated result.
3. Try normal, empty, malformed and boundary cases where safe. For performance, compare the same workload and hardware over repeated trials. Report units, spread, errors and resource use.
4. If a check fails, keep the smallest failing example. Fix one cause and repeat old and new cases. Do not generalize one device, pilot, historical measurement or target to other conditions.

**Useful result** — Expected versus observed, what was skipped, evidence location and limits on the conclusion.
