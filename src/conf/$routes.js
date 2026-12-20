import HomeCtrl from '../controllers/HomeCtrl.js';
import NotfoundCtrl from '../controllers/NotfoundCtrl.js';
import $routes_api_v1_5 from './$routes_api_v1_5.js';
import { $routes_examples } from './$routes_examples.js';
import TutorialIndexCtrl from '../controllers/tutorial/TutorialIndexCtrl.js';
import TutorialCh01Ctrl from '../controllers/tutorial/TutorialCh01Ctrl.js';
import TutorialCh02Ctrl from '../controllers/tutorial/TutorialCh02Ctrl.js';
import TutorialCh03Ctrl from '../controllers/tutorial/TutorialCh03Ctrl.js';
import TutorialCh04Ctrl from '../controllers/tutorial/TutorialCh04Ctrl.js';
import TutorialCh05Ctrl from '../controllers/tutorial/TutorialCh05Ctrl.js';
import TutorialCh06Ctrl from '../controllers/tutorial/TutorialCh06Ctrl.js';
import TutorialCh07Ctrl from '../controllers/tutorial/TutorialCh07Ctrl.js';
import TutorialCh08Ctrl from '../controllers/tutorial/TutorialCh08Ctrl.js';
import TutorialCh09Ctrl from '../controllers/tutorial/TutorialCh09Ctrl.js';
import TutorialCh10Ctrl from '../controllers/tutorial/TutorialCh10Ctrl.js';

const $routes = [
  ['when', '/',                        HomeCtrl],
  ['when', '/tutorial',                TutorialIndexCtrl],
  ['when', '/tutorial/introduction',   TutorialCh01Ctrl],
  ['when', '/tutorial/installation',   TutorialCh02Ctrl],
  ['when', '/tutorial/app',            TutorialCh03Ctrl],
  ['when', '/tutorial/router',         TutorialCh04Ctrl],
  ['when', '/tutorial/controller',     TutorialCh05Ctrl],
  ['when', '/tutorial/model',          TutorialCh06Ctrl],
  ['when', '/tutorial/view',           TutorialCh07Ctrl],
  ['when', '/tutorial/directives',     TutorialCh08Ctrl],
  ['when', '/tutorial/corelib',        TutorialCh09Ctrl],
  ['when', '/tutorial/todo-example',   TutorialCh10Ctrl],
  ['notfound', NotfoundCtrl],

  ...$routes_api_v1_5,
  ...$routes_examples,
];

export { $routes };
