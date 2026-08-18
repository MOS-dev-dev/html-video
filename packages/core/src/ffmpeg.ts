import { execSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

let cachedFfmpegPath: string | null = null;

/**
 * Locate the ffmpeg binary across platforms, with automatic discovery on Windows
 * (checking PATH, WinGet package directory, Playwright ffmpeg, Chocolatey, etc).
 */
export function resolveFfmpegPath(): string {
  if (cachedFfmpegPath && existsSync(cachedFfmpegPath)) {
    return cachedFfmpegPath;
  }

  const isWin = process.platform === 'win32';

  // 1. Check `which` / `where.exe`
  try {
    const checkCmd = isWin ? 'where.exe ffmpeg' : 'which ffmpeg';
    const stdout = execSync(checkCmd, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    const lines = stdout.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
      if (existsSync(line)) {
        cachedFfmpegPath = line;
        return line;
      }
    }
  } catch {
    /* ignore */
  }

  // 2. Windows-specific well-known paths
  if (isWin) {
    const localAppData = process.env.LOCALAPPDATA || join(homedir(), 'AppData', 'Local');

    // WinGet package location
    const wingetPkg = join(localAppData, 'Microsoft', 'WinGet', 'Packages');
    if (existsSync(wingetPkg)) {
      try {
        for (const dir of readdirSync(wingetPkg)) {
          if (dir.toLowerCase().includes('ffmpeg')) {
            const candidate1 = join(wingetPkg, dir, 'ffmpeg-9.0-full_build', 'bin', 'ffmpeg.exe');
            if (existsSync(candidate1)) {
              cachedFfmpegPath = candidate1;
              return candidate1;
            }
            const candidate2 = join(wingetPkg, dir, 'bin', 'ffmpeg.exe');
            if (existsSync(candidate2)) {
              cachedFfmpegPath = candidate2;
              return candidate2;
            }
          }
        }
      } catch {
        /* ignore */
      }
    }

    // Playwright downloaded ffmpeg location
    const pwDir = join(localAppData, 'ms-playwright');
    if (existsSync(pwDir)) {
      try {
        for (const dir of readdirSync(pwDir)) {
          if (dir.toLowerCase().includes('ffmpeg')) {
            const candidate = join(pwDir, dir, 'ffmpeg-win64.exe');
            if (existsSync(candidate)) {
              cachedFfmpegPath = candidate;
              return candidate;
            }
            const candidate2 = join(pwDir, dir, 'ffmpeg.exe');
            if (existsSync(candidate2)) {
              cachedFfmpegPath = candidate2;
              return candidate2;
            }
          }
        }
      } catch {
        /* ignore */
      }
    }

    // Program Files / Chocolatey / root paths
    const wellKnown = [
      'C:\\Program Files\\ffmpeg\\bin\\ffmpeg.exe',
      'C:\\ProgramData\\chocolatey\\bin\\ffmpeg.exe',
      'C:\\ffmpeg\\bin\\ffmpeg.exe',
    ];
    for (const p of wellKnown) {
      if (existsSync(p)) {
        cachedFfmpegPath = p;
        return p;
      }
    }
  }

  return 'ffmpeg';
}
