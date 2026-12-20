import { HTTPServer } from '@mikosoft/spa-server';

const server = new HTTPServer({
  port: process.env.PORT || 5053,
  staticDir: '../dist',
  indexFile: 'index.html',
  ssr: 'all',
  ssrConsole: false,
});

server.start();
