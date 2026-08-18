import http from 'http';
import net from 'net';
import { spawn } from 'child_process';

const CHROME_PORT = 9220;
const PUBLIC_PORT = 9222;

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = 'D:\\html-video\\chrome-cdp-profile';

console.log([cdp-bridge] Launching Chrome on 127.0.0.1:...);
const chromeProc = spawn(chromePath, [
  --remote-debugging-port=,
  --user-data-dir=,
  '--no-first-run',
  '--no-default-browser-check',
  'http://127.0.0.1:3071'
], {
  detached: true,
  stdio: 'ignore'
});
chromeProc.unref();

const server = http.createServer((req, res) => {
  const options = {
    hostname: '127.0.0.1',
    port: CHROME_PORT,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: localhost:
    }
  };

  const proxyReq = http.request(options, (proxyRes) => {
    if (req.url && (req.url.startsWith('/json') || req.url === '/')) {
      let body = '';
      proxyRes.on('data', chunk => body += chunk);
      proxyRes.on('end', () => {
        const hostHeader = req.headers.host || 192.168.68.18:;
        const rewritten = body.replace(/ws:\/\/localhost:\d+/g, ws://)
                              .replace(/ws:\/\/127\.0\.0\.1:\d+/g, ws://);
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
    res.end(CDP Bridge Error: );
  });

  req.pipe(proxyReq, { end: true });
});

server.on('upgrade', (req, socket, head) => {
  const proxySocket = net.connect(CHROME_PORT, '127.0.0.1', () => {
    let rawReq = ${req.method}  HTTP/1.1\r\n;
    for (const [key, val] of Object.entries(req.headers)) {
      if (key.toLowerCase() === 'host') {
        rawReq += Host: localhost:\r\n;
      } else {
        rawReq += ${key}: \r\n;
      }
    }
    rawReq += '\r\n';
    proxySocket.write(rawReq);
    if (head && head.length) proxySocket.write(head);

    socket.pipe(proxySocket);
    proxySocket.pipe(socket);
  });

  proxySocket.on('error', () => {
    socket.destroy();
  });
  socket.on('error', () => {
    proxySocket.destroy();
  });
});

server.listen(PUBLIC_PORT, '0.0.0.0', () => {
  console.log([cdp-bridge] CDP LAN Bridge running on http://0.0.0.0:);
});
