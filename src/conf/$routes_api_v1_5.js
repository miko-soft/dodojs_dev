import APIReferenceIndexCtrl from '../controllers/api-reference/v1.5/APIReferenceIndexCtrl.js';
import APIReferenceAppCtrl from '../controllers/api-reference/v1.5/APIReferenceAppCtrl.js';
import APIReferenceAppOneCtrl from '../controllers/api-reference/v1.5/APIReferenceAppOneCtrl.js';
import APIReferenceControllerCtrl from '../controllers/api-reference/v1.5/APIReferenceControllerCtrl.js';
import APIReferenceModelCtrl from '../controllers/api-reference/v1.5/APIReferenceModelCtrl.js';
import APIReferenceViewCtrl from '../controllers/api-reference/v1.5/APIReferenceViewCtrl.js';
import APIReferenceDdCtrl from '../controllers/api-reference/v1.5/APIReferenceDdCtrl.js';
import APIReferenceDdClonersCtrl from '../controllers/api-reference/v1.5/APIReferenceDdClonersCtrl.js';
import APIReferenceDdListenersCtrl from '../controllers/api-reference/v1.5/APIReferenceDdListenersCtrl.js';

import APIReferenceLibAPICallCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibAPICallCtrl.js';
import APIReferenceLibHTTPClientCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibHTTPClientCtrl.js';
import APIReferenceLibHTTPClientFetchCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibHTTPClientFetchCtrl.js';
import APIReferenceLibAuthCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibAuthCtrl.js';
import APIReferenceLibFormCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibFormCtrl.js';
import APIReferenceLibBrowserStorageCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibBrowserStorageCtrl.js';
import APIReferenceLibCookieCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibCookieCtrl.js';
import APIReferenceLibEventEmitterCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibEventEmitterCtrl.js';
import APIReferenceLibNavigCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibNavigCtrl.js';
import APIReferenceLibPaginatorCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibPaginatorCtrl.js';
import APIReferenceLibStringTypeConvertCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibStringTypeConvertCtrl.js';
import APIReferenceLibUtilCtrl from '../controllers/api-reference/v1.5/lib/APIReferenceLibUtilCtrl.js';

const $routes_api_v1_5 = [
  ['when', '/api-reference/v1_5', APIReferenceIndexCtrl],
  ['when', '/api-reference/v1_5/app', APIReferenceAppCtrl],
  ['when', '/api-reference/v1_5/appone', APIReferenceAppOneCtrl],
  ['when', '/api-reference/v1_5/controller', APIReferenceControllerCtrl],
  ['when', '/api-reference/v1_5/model', APIReferenceModelCtrl],
  ['when', '/api-reference/v1_5/view', APIReferenceViewCtrl],
  ['when', '/api-reference/v1_5/dd', APIReferenceDdCtrl],
  ['when', '/api-reference/v1_5/ddcloners', APIReferenceDdClonersCtrl],
  ['when', '/api-reference/v1_5/ddlisteners', APIReferenceDdListenersCtrl],

  ['when', '/api-reference/v1_5/lib/apicall', APIReferenceLibAPICallCtrl],
  ['when', '/api-reference/v1_5/lib/httpclient', APIReferenceLibHTTPClientCtrl],
  ['when', '/api-reference/v1_5/lib/httpclientfetch', APIReferenceLibHTTPClientFetchCtrl],
  ['when', '/api-reference/v1_5/lib/auth', APIReferenceLibAuthCtrl],
  ['when', '/api-reference/v1_5/lib/form', APIReferenceLibFormCtrl],
  ['when', '/api-reference/v1_5/lib/browserstorage', APIReferenceLibBrowserStorageCtrl],
  ['when', '/api-reference/v1_5/lib/cookie', APIReferenceLibCookieCtrl],
  ['when', '/api-reference/v1_5/lib/eventemitter', APIReferenceLibEventEmitterCtrl],
  ['when', '/api-reference/v1_5/lib/navig', APIReferenceLibNavigCtrl],
  ['when', '/api-reference/v1_5/lib/paginator', APIReferenceLibPaginatorCtrl],
  ['when', '/api-reference/v1_5/lib/stringtypeconvert', APIReferenceLibStringTypeConvertCtrl],
  ['when', '/api-reference/v1_5/lib/util', APIReferenceLibUtilCtrl],
];

export default $routes_api_v1_5;
