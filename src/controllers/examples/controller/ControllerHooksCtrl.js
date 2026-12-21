import { corelib } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import hooks from '/views/pages/examples/controller/hooks.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ControllerHooksCtrl.js?raw';



export default class ControllerHooksCtrl extends ExampleCtrl {

  constructor(app) {
    super();
    // console.log('constructor() --app::', app);
  }

  async __loader(trx) {
    this.setTitle('Hooks');
    this.setDescription('The examples which shows how to use the DoDo Framework in single page application.');
    this.setKeywords('dodo, framework, javascript, js, single page app, spa');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', hooks);
    this.loadView('#sidebar-examples', sidebar);
    console.log('__loader() --trx::', trx);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'controller-hooks';
    console.log('__init() --trx::', trx);
    console.log('__init() --navig::', corelib.navig);
    console.log('__init() --ctrl::', this);
    this.loadSourceCode(ctrlSrc, hooks);
  }

  async __rend(trx) {
    console.log('__rend() --trx::', trx);
    await this.render();
    await this.ddUNLISTEN();
    this.ddHref();
  }

  async __postrend(trx) {
    console.log('__postrend() --trx::', trx);
    if (window.hljs) window.hljs.highlightAll();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    console.log('__destroy() --navig::', corelib.navig);
    this.unloadCSS(['https://cdnjs.cloudflare.com/ajax/libs/prism/1.23.0/themes/prism-coy.min.css']);
    this.unloadJS();
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

}
