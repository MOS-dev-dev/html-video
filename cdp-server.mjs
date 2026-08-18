import http from 'http';
import net from 'net';
import { spawn } from 'child_process';
import path from 'path';

import fs from 'fs';

const INTERNAL_PORT = 9330;
const PUBLIC_PORT = 9333;

const chromiumExe = path.join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1234', 'chrome-win64', 'chrome.exe');
const userDataDir = path.join(process.env.TEMP || 'C:\\Temp', 'playwright-cdp-profile');
try { fs.mkdirSync(userDataDir, { recursive: true }); } catch {}

console.log('[cdp-server] Spawning Playwright Chromium on internal port ' + INTERNAL_PORT);
const proc = spawn(chromiumExe, [
  '--remote-debugging-port=' + INTERNAL_PORT,
  '--user-data-dir=' + userDataDir,
  '--no-first-run',
  '--no-default-browser-check',
  '--remote-allow-origins=*',
  'http://127.0.0.1:3071'
]);

proc.stdout?.on('data', d => console.log('[chromium out]:', d.toString().trim()));
proc.stderr?.on('data', d => console.log('[chromium err]:', d.toString().trim()));
proc.on('exit', (code, sig) => console.log('[chromium exit]:', code, sig));

async function waitForChromium() {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch('http://127.0.0.1:' + INTERNAL_PORT + '/json/version');
      if (r.ok) {
        console.log('[cdp-server] Chromium ready on internal port ' + INTERNAL_PORT);
        return true;
      }
    } catch {
      await new Promise(res => setTimeout(res, 500));
    }
  }
  throw new Error('Chromium failed to start on port ' + INTERNAL_PORT);
}

await waitForChromium();

const server = http.createServer((req, res) => {
  const options = {
    hostname: '127.0.0.1',
    port: INTERNAL_PORT,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: 'localhost:' + INTERNAL_PORT
    }
  };

  const proxyReq = http.request(options, (proxyRes) => {
    if (req.url && (req.url.startsWith('/json') || req.url === '/')) {
      let body = '';
      proxyRes.on('data', chunk => body += chunk);
      proxyRes.on('end', () => {
        const hostHeader = req.headers.host || ('192.168.68.18:' + PUBLIC_PORT);
        const rewritten = body.replace(/ws:\/\/localhost:\d+/g, 'ws://' + hostHeader)
                             .replace(/ws:\/\/127\.0\.0\.1:\d+/g, 'ws://' + hostHeader);
        res.writeHead(proxyRes.statusCode || 200, {
          ...proxyRes.headers,
          'content-length': Buffer.byteLength(rewritten),
          'access-control-allow-origin': '*'
        });
        res.end(rewritten);
      });
    } else {
      res.writeHead(proxyRes.statusCode || 200, {
        ...proxyRes.headers,
        'access-control-allow-origin': '*'
      });
      proxyRes.pipe(res, { end: true });
    }
  });

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'content-type': 'text/plain' });
    res.end('CDP Server Error: ' + err.message);
  });

  req.pipe(proxyReq, { end: true });
});

server.on('upgrade', (req, socket, head) => {
  const proxySocket = net.connect(INTERNAL_PORT, '127.0.0.1', () => {
    let rawReq = req.method + ' ' + req.url + ' HTTP/1.1\r\n';
    for (const [key, val] of Object.entries(req.headers)) {
      if (key.toLowerCase() === 'host') {
        rawReq += 'Host: localhost:' + INTERNAL_PORT + '\r\n';
      } else {
        rawReq += key + ': ' + val + '\r\n';
      }
    }
    rawReq += '\r\n';
    proxySocket.write(rawReq);
    if (head && head.length) proxySocket.write(head);

    socket.pipe(proxySocket);
    proxySocket.pipe(socket);
  });

  proxySocket.on('error', () => socket.destroy());
  socket.on('error', () => proxySocket.destroy());
});

server.listen(PUBLIC_PORT, '0.0.0.0', () => {
  console.log('[cdp-server] Playwright CDP Server listening on http://0.0.0.0:' + PUBLIC_PORT);
});