import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddRequired from '/views/pages/examples/dd/dd-required.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdRequiredCtrl.js?raw';



export default class DdRequiredCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddRequired = true;
    this.setTitle('dd-required');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddRequired);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-required';
    this.myBool = true;
    this.x = 'This is X';
    this.$model.n1 = 0;
    this.$model.req = {};
    this.$model.a = 10;
    this.loadSourceCode(ctrlSrc, ddRequired);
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


  req1() {
    this.$model.req = { bool: true };
  }

  isRequired() {
    return this.x === 'This is X';
  }


  req2() {
    this.$model.n1 = 8;
  }
  isRequired2() {
    return this.$model.n1 > 6 && this.$model.n1 < 10;
  }


  toggleREQ() {
    this.$model.reqX = !this.$model.reqX;
  }


  changeNumber(n) {
    this.$model.a = n;
  }

}
