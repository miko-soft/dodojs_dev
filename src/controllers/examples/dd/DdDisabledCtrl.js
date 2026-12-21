import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddDisabled from '/views/pages/examples/dd/dd-disabled.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdDisabledCtrl.js?raw';



export default class DdDisabledCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddDisabled = true;
    this.setTitle('dd-disabled');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddDisabled);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-disabled';
    this.myBool = true;
    this.x = 'This is X';
    this.$model.n1 = 0;
    this.$model.my = {};
    this.$model.a = 10;
    this.loadSourceCode(ctrlSrc, ddDisabled);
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


  dis1() {
    this.$model.my = { bool: true };
  }

  isDisabled() {
    return this.x === 'This is X';
  }


  dis2() {
    this.$model.n1 = 8;
  }
  isDisabled2() {
    return this.$model.n1 > 6 && this.$model.n1 < 10;
  }


  toggleDIS() {
    this.$model.disX = !this.$model.disX;
  }


  changeNumber(n) {
    this.$model.a = n;
  }


  myAlert() {
    console.log('My Alert');
    alert('My Alert');
  }

}
