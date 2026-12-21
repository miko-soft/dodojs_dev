import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddChange from '/views/pages/examples/ddListeners/dd-change.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdChangeCtrl.js?raw';



export default class DdChangeCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddChange = true;
    this.setTitle('dd-change');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddChange);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-change';
    this.loadSourceCode(ctrlSrc, ddChange);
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


  // update dd-switch and dd-if every time the SELECT is changed
  async runCHANGE(n, val) {
    if (n === 1) {
      this.$model.change1 = val;
    } else if (n === 2) {
      this.$model.change2 = val;
    }
  }


  onChange() {
    this.$model.changed_text = this.$elem.myProdElem.value;
  }


}
