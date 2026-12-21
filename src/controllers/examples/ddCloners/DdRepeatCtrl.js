import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddRepeat from '/views/pages/examples/ddCloners/dd-repeat.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdRepeatCtrl.js?raw';



export default class DdRepeatCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddRepeat = true;
    this.setTitle('dd-repeat');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddRepeat);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddcloners-dd-repeat';
    this.$model.myNumberA = 2;
    this.$model.myNumberB = 4;
    this.loadSourceCode(ctrlSrc, ddRepeat);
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


  changeModel1() {
    this.$model.myNumberA = 4;
  }


  changeModel2() {
    this.$model.myNumberB = 1;
  }
  setNumbers(n = 0) {
    return this.$model.myNumberB + n;
  }


}
