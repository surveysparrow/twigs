/* Serves the built Storybook (storybook-static) to the visual tests. */
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'storybook-static');
const port = Number(process.env.VISUAL_PORT || 6007);
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2'
};

http
  .createServer((request, response) => {
    const file = path.join(root, decodeURIComponent(request.url.split('?')[0]));
    // nothing outside the Storybook folder is served
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    fs.readFile(file, (error, content) => {
      if (error) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
      response.end(content);
    });
  })
  .listen(port, '127.0.0.1');
