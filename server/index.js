import { SpaServer } from '@mikosoft/spa-server';

const server = new SpaServer({
  port: process.env.PORT || 5053,
  staticDir: '../dist',
  indexFile: 'index.html',
});

server.start();
