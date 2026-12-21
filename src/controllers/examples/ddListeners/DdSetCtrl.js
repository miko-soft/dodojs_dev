import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddSet from '/views/pages/examples/ddListeners/dd-set.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdSetCtrl.js?raw';



export default class DdSetCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddSet = true;
    this.setTitle('dd-set');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddSet);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-set';
    this.loadSourceCode(ctrlSrc, ddSet);
  }

  async __rend(trx) {
    await this.render();
  }


  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }


  printInConsole() {
    console.log('mySet1::', this.mySet1);
  }

  setSeeConsole() {
    console.log('mySet_orig::', typeof this.$model.mySet_orig, this.$model.mySet_orig);
    console.log('mySet_converted::', typeof this.$model.mySet_converted, this.$model.mySet_converted);
  }


}
