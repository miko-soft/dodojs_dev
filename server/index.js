import { HTTPServer } from '@mikosoft/spa-server';

const httpOpts = {
  staticDir: 'dist',
  indexFile: 'index.html',
  urlRewrite: {},
  port: process.env.PORT || 3122,
  timeout: 30 * 1000, // 30 seconds (if 0 never timeout)
  acceptEncoding: 'gzip',
  responseHeaders: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Origin, Content-Type, Accept, Authorization',
    'Access-Control-Allow-Methods': 'OPTIONS, GET',
    'Access-Control-Max-Age': '3600'
  },
  ssr: 'all', // none, all, botsonly - SPA must dispatch 'ssr-ready' event when DOM is ready
  ssrConsole: false,
  ssrModifier: null,
  debug: false,
  debugHTML: false
};
const httpServer = new HTTPServer(httpOpts);
httpServer.start();
