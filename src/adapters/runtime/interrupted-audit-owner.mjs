import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { observeLocalProcessOwner } from './local-process-identity.mjs';

// A current negative observation, never a historical tree-closure receipt.
// Reject even unrelated matching supervisors, opaque workers and children of a
// reused PID. No command lines or executable paths leave the observation.
const inventory = String.raw`
$ErrorActionPreference = 'Stop'
$scope = [Console]::In.ReadToEnd() | ConvertFrom-Json
$rows = @(Get-CimInstance -ClassName Win32_Process -Property Name,ProcessId,ParentProcessId,CommandLine)
if ($rows.Count -eq 0 -or $rows.Count -gt 16384 -or $PID -notin $rows.ProcessId) { throw 'Incomplete inventory' }
foreach ($row in $rows) {
  if (!$row.Name -or $null -eq $row.ParentProcessId -or $null -eq $row.ProcessId) { throw 'Missing process identity' }
  if ($row.ParentProcessId -eq $scope.creator -or $row.Name -in $scope.images -or
      ($row.Name -eq 'node.exe' -and (!$row.CommandLine -or $row.CommandLine -like '*agentic-process-worker.mjs*'))) {
    'BUSY'
    return
  }
}
'CLEAR'
`;

export function interruptedAuditOwnerInactive(identity, configuration) {
  if (process.platform !== 'win32' || observeLocalProcessOwner(identity) !== 'terminated') return false;
  const images = [configuration.controller.helper_path, configuration.native.executable].map(file => path.basename(file));
  if (images.some(name => !/^[a-z0-9._-]+\.exe$/i.test(name))) return false;
  const shell = path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32/WindowsPowerShell/v1.0/powershell.exe');
  try {
    const status = execFileSync(shell, ['-NoProfile', '-NonInteractive', '-Command', inventory], {
      windowsHide: true, shell: false, encoding: 'utf8', timeout: 10000, maxBuffer: 4096,
      input: JSON.stringify({ creator: identity.pid, images }), stdio: ['pipe', 'pipe', 'pipe'],
    });
    return status.trim() === 'CLEAR' && observeLocalProcessOwner(identity) === 'terminated';
  } catch { return false; }
}
