import { corelib } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import navig1 from '/views/pages/examples/lib/navig/navig1.html?raw';
import ExampleCtrl from '../../ExampleCtrl.js';
import ctrlSrc from './Navig1Ctrl.js?raw';




export default class Navig1Ctrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('Navig1');
    this.setDescription('Test the Navig lib.');
    this.setKeywords('dodo, examples, Navig');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', navig1);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'lib-navig1';
    console.log('navig1::', corelib.navig);
    this.loadSourceCode(ctrlSrc, navig1);
  }

  async __rend(trx) {
    await this.render();
  }


  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }
  __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    console.log('Navig1 destroy');
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }



  runGOTO(url) {
    corelib.navig.goto(url);
  }

  runBACK() {
    corelib.navig.back();
  }

  runFORWARD() {
    corelib.navig.forward();
  }

  runRELOAD() {
    corelib.navig.reload();
  }

}
