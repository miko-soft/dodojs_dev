import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddMin from '/views/pages/examples/dd/dd-min.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdMinCtrl.js?raw';



export default class DdMinCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddMin = true;
    this.setTitle('dd-min');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddMin);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-min';
    this.myMin = '5';
    this.$model.minVal = '0';
    this.$model.minDate = '2024-01-01';
    this.loadSourceCode(ctrlSrc, ddMin);
  }

  async __rend(trx) {
    await this.render();
  }


  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }


  setMinNegative() {
    this.$model.minVal = '-10';
  }

  setMinPositive() {
    this.$model.minVal = '1';
  }

  getMinDate() {
    return '2025-01-01';
  }

}
