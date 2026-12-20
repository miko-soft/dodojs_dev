import { HTTPServer_noSSR } from '@mikosoft/spa-server';

const server = new HTTPServer_noSSR({
  port: process.env.PORT || 5053,
  staticDir: '../dist',
  indexFile: 'index.html',
});

server.start();
