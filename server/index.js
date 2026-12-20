import { HTTPServer } from '@mikosoft/spa-server';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const server = new HTTPServer({
  port: process.env.PORT || 5053,
  staticDir: resolve(__dirname, '../dist'),
  indexFile: 'index.html',
  ssr: 'all',
  ssrConsole: false,
});

server.start();
