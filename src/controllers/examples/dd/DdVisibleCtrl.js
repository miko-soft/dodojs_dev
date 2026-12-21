import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddVisible from '/views/pages/examples/dd/dd-visible.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdVisibleCtrl.js?raw';



export default class DdVisibleCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddVisible = true;
    this.setTitle('dd-visible');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddVisible);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-visible';
    this.myBool = true;
    this.$model.my = {};
    this.x = 'This is X';
    this.$model.n1 = 5;
    this.$model.n2 = 8;
    this.$model.a = 10;
    this.loadSourceCode(ctrlSrc, ddVisible);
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


  show1() {
    this.$model.my = { bool: true };
  }

  isVisible() {
    return this.x === 'This is X';
  }

  changeNumber(n) {
    this.$model.a = n;
  }


  // show/hide elements with button click
  toggleVisible() {
    this.$model.visX = !this.$model.visX;
    // console.log('toggleSHOW::', this.$model.visX);
  }

}
