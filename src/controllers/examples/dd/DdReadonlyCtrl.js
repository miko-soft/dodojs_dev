import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddReadonly from '/views/pages/examples/dd/dd-readonly.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdReadonlyCtrl.js?raw';



export default class DdReadonlyCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddReadonly = true;
    this.setTitle('dd-readonly');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddReadonly);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-readonly';
    this.myBool = true;
    this.x = 'This is X';
    this.$model.n1 = 0;
    this.$model.ro = {};
    this.$model.a = 10;
    this.loadSourceCode(ctrlSrc, ddReadonly);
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


  ro1() {
    this.$model.ro = { bool: true };
  }

  isReadonly() {
    return this.x === 'This is X';
  }


  ro2() {
    this.$model.n1 = 8;
  }
  isReadonly2() {
    return this.$model.n1 > 6 && this.$model.n1 < 10;
  }


  toggleRO() {
    this.$model.roX = !this.$model.roX;
  }


  changeNumber(n) {
    this.$model.a = n;
  }

}
