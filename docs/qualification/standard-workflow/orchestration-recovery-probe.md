# STANDARD orchestration: absent-fence recovery probe

The stabilization source journey on candidate `0fc6506d` reached independently
observed remote/local post-merge convergence. Its connector changed after initial
entry, so it is not the final frozen P0 nominal. The 277 public calls span
410.03 minutes: 214.96 minutes inside calls and 195.07 minutes between calls.
The gaps have several causes whose individual shares remain unmeasured.

## Read-only measurements

An isolated PostgreSQL copy preserves all 249 canonical artifacts, including
93 operation journals and the completed process. Every content and metadata
hash was checked against the source observation. No Native actor or product
effect ran during profiling. The original database and Git history were retained.

The public API using the CLI's normal process environment takes 16.06 seconds
for the first measured preview and 14.01/13.94 seconds for two subsequent calls
in that process. A separate CPU-profiled first preview takes 16.70 seconds.
Fresh Node processes are called cold here; operating-system and server caches
were not forcibly cleared. These few samples are not a statistical guarantee.

Each preview performs three full authenticated history reads. The observed
transport makes 30 single reads and 18 bounded batch reads, returning about
67.3 million UTF-8 bytes including transport JSON. One implementation hash pass
over 797 entries costs roughly 0.12 to 0.25 seconds in the component samples;
that pass alone does not explain the workflow's long calls. The explicit-
environment SDK route uses child processes instead of the default worker and
is kept as a distinct measurement, not mixed into the CLI comparator.

## Isolated correction

The accepted-control recovery probe used to authenticate the entire process
before checking whether a held resource fence existed. With no held fence it
can return no candidate after the fence read. This result grants no permission
and proves no workflow completion. Ordinary entry inspection and subsequent
operation/effect admission keep their existing authentication. A held-fence
candidate still authenticates its exact instance and rereads the fence.

The paired component experiment uses the same completed copied checkpoint and
the genuine frozen host history authenticator. Its old probe takes 3.05–3.33
seconds; the prototype takes 15–21 milliseconds, both returning null without
writes. This is a measured reduction of one unnecessary history read. It is
not a measured speedup of the whole public API or complete workflow.

The short regression covers absent/released fences, candidate authentication
failure, changed revision, fence change during authentication, active owner and
unavailable fence. The existing actual-host acceptance-control fixtures cover
SQLite DUAL/db-only, live-owner exclusion, denied/aborted permission and real
process interruptions at retirement boundaries. Their added tamper case requires
entry to reject a forged journal even with a released fence. These fixtures
use controlled authorities and do not qualify genuine Native execution.

No cache crosses calls or effect boundaries. No CLI flag, JSON contract,
permission, store, dependency or architecture decision is added. Generated
STANDARD bindings are refreshed because their implementation digest changes.

## Remaining qualification

Whole-entry paired timing, equivalent early checkpoints, the final frozen
nominal, dedicated restart/refusal/UNKNOWN scenarios and installed-archive
replay retain separate unexecuted verdicts. Preserve the original timings,
refusals and receipts. A successor candidate needs its own frozen evidence;
this component result grants no P0 GO and removes no remaining activity.

## Local validation outcomes

- PASS: the seven focused probe cases and the 61-check short agentic kernel.
- PASS: actual acceptance-control host/entry/crash cases in DUAL and db-only,
  including the forged-journal refusal after fence release.
- PASS: startup/model (62 checks), cycle component (32 checks in each active
  profile) and offline composition (69 checks).
- PASS: CLI output contracts, no implicit writes, document references,
  Markdown contract and CLI surface inventory.
- FAIL, retained separately: invoking the legacy cycle fixture without a
  selector still chooses retired FILES and raises FIXTURE_STATE_MODE_INVALID.
  Both that launcher and its fixture library are byte-identical to the frozen
  source. The active profiles were run with explicit selectors. This correction
  does not reintroduce FILES or repair that independent test selector.
- NOT_RUN: genuine Native execution and complete source/installed journeys
  with this successor. Short CI admission has its own recorded verdict.
