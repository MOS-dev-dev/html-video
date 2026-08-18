import { execSync } from 'node:child_process';
import type { CliContext } from '../context.js';
import { ok } from '../output.js';
import { resolveFfmpegPath } from '@html-video/core';

import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

interface Check {
  name: string;
  status: 'ok' | 'warning' | 'missing' | 'error';
  value?: string;
  install_hint?: string;
  detail?: string;
}

function which(cmd: string): string | null {
  try {
    const isWin = process.platform === 'win32';
    const checkCmd = isWin ? `where.exe ${cmd}` : `which ${cmd}`;
    return execSync(checkCmd, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .split(/\r?\n/)[0] || null;
  } catch {
    return null;
  }
}

function version(cmd: string, args = '--version'): string | null {
  try {
    return execSync(`"${cmd}" ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .split('\n')[0]
      ?? null;
  } catch {
    return null;
  }
}

export async function runDoctor(ctx: CliContext): Promise<void> {
  const checks: Check[] = [];

  // Node
  const nodeV = process.version;
  checks.push({
    name: 'node-version',
    status: parseInt(nodeV.slice(1)) >= 20 ? 'ok' : 'warning',
    value: nodeV,
    detail: 'html-video targets Node 20+',
  });

  // ffmpeg
  const ffmpegBin = resolveFfmpegPath();
  const ffmpegVer = version(ffmpegBin, '-version');
  if (ffmpegVer || (ffmpegBin && existsSync(ffmpegBin))) {
    checks.push({ name: 'ffmpeg', status: 'ok', value: ffmpegVer?.split(' ')[2] ?? 'installed' });
  } else {
    checks.push({
      name: 'ffmpeg',
      status: 'missing',
      install_hint: 'winget install Gyan.FFmpeg (Windows) / brew install ffmpeg (macOS) / apt install ffmpeg (Linux)',
    });
  }

  // chromium / chrome (for HF puppeteer / playwright)
  const isWin = process.platform === 'win32';
  const localAppData = process.env.LOCALAPPDATA || join(homedir(), 'AppData', 'Local');
  const chromePaths = isWin
    ? [
        join(localAppData, 'ms-playwright'),
        join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      ]
    : [
        join(homedir(), 'Library', 'Caches', 'ms-playwright'),
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/chromium',
        '/usr/bin/google-chrome',
      ];
  const chromiumOk = chromePaths.some((p) => existsSync(p)) || Boolean(which('chrome') || which('chromium') || which('msedge'));
  checks.push({
    name: 'chromium',
    status: chromiumOk ? 'ok' : 'warning',
    detail: chromiumOk ? 'Chrome/Playwright chromium found in standard location' : 'Chrome/Chromium not detected; HF render will need a browser',
  });

  // Engines
  for (const engine of ctx.engines.list()) {
    checks.push({
      name: `adapter-${engine.id}`,
      status: 'ok',
      value: engine.upstreamVersion,
      detail: `${engine.name} adapter loaded`,
    });
  }

  // Templates
  const tcount = ctx.templates.list().length;
  checks.push({
    name: 'templates',
    status: tcount >= 1 ? 'ok' : 'warning',
    value: `${tcount} discovered`,
    detail: tcount === 0 ? 'No templates found in templates/ — install or scaffold some' : undefined,
  });

  const overall: 'ok' | 'warning' | 'error' = checks.some((c) => c.status === 'error')
    ? 'error'
    : checks.some((c) => c.status === 'missing' || c.status === 'warning')
      ? 'warning'
      : 'ok';

  ok({
    overall,
    project_root: ctx.projectRoot,
    checks,
  });
}
