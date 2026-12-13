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

## Full command on the current development base

The paired Windows test compared `d6040882` with `768199e3`. It used the
public `aidn runtime workflow-run` entry in two offline test clients with
the same Git seed. A PostgreSQL template supplied 35 artifacts and 269
database rows to each. Both clients refused the copied activation. Each
fresh clone then acquired its own project authorization through the
fixture installer. Their initial database digests and Git commits matched.
The test ended at the first human mode question, before
any Native allocation.

Both versions reached that question in 17 calls. The comparison checked
operation names, cursor state, authorization requirements, receipt outcomes
and effect status. Each version authenticated its own history. Revisions
556 and 557 have distinct model and implementation pins. Signed records
from one run were never substituted into the other.

The table reports four pairs of whole CLI preview times, in milliseconds.
Each sample starts a fresh Node process. The versions alternated order within
pairs. Filesystem and database caches were left in place. Other work on the
host could affect elapsed time. These small samples describe one checkpoint.

| Pair | First version | Development | With probe change |
| --- | --- | ---: | ---: |
| 1 | Development | 7799 | 7197 |
| 2 | With probe change | 7630 | 7142 |
| 3 | Development | 7797 | 7343 |
| 4 | With probe change | 8694 | 7978 |
| Median | | 7798 | 7270 |

The median fell by 528 ms (6.8%). In a separate API measurement, the first
call took 6764 and 5389 ms respectively. Three subsequent calls per process
had medians of 5459 and 4731 ms. A separate instrumented preview counted
11 single reads and three batches on the development base, then nine single
reads and two batches with the change. The returned worker payloads fell
from 4,831,374 to 3,442,912 bytes (28.7%). These byte counts include transport
JSON. They measure database access and say nothing about model token savings.

Each version kept the same preview across four fresh processes. Both refused a
wrong plan hash with `STANDARD_ENTRY_EXACT_ACTION_REQUIRED`. The snapshots
of the 294 database rows, checkout, authority and control files were unchanged
across previews and the rejected requests. No Native files were allocated.

A second comparison used the original authenticator for the completed
249-artifact PostgreSQL copy described above. The two versions of the
isolated recovery probe took medians of 3033 and 16 ms and returned no
candidate. The instance digest and fence remained unchanged. This later
checkpoint measures the probe only. It grants no cross-version admission.

## Regression coverage on the updated base

The same seven fixture runs passed on each version. The comparison used
the updated acceptance-control fixture against both code trees, changing
only its import paths. It covered both active SQLite profiles, an active
owner, permission refusal, interrupted recovery, altered history and a
duplicate attempt without a second write. The remaining runs covered the
decision channel, branch checkout, fetch, fast-forward and accepted
post-merge decisions. A partial checkout retained UNKNOWN and its original
branch tip. The fixtures used controlled principals and temporary Git
repositories.

The updated branch passed the agentic kernel (61 checks), startup model
(62), cycle component (32 per active profile), offline composition (69),
CLI output contracts, implicit-write checks and surface inventory.

## Remaining qualification

No complete Native journey ran on the optimization branch. A full nominal
on a frozen candidate, dedicated restart, refusal and UNKNOWN scenarios,
and installed-archive replay still have separate verdicts. No overall
workflow speedup, model cost reduction or P0 GO follows from these samples.

## Original validation outcomes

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
