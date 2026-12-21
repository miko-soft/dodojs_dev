import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddIfNested from '/views/pages/examples/dd/dd-if-nested.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdIfNestedCtrl.js?raw';



export default class DdIfNestedCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddIf = true;
    // this.$debugOpts.ddModel = true;
    this.setTitle('dd-if (nested)');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddIfNested);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-if-nested';
    this.$model.varA = false;
    this.$model.varB = 5;
    this.loadSourceCode(ctrlSrc, ddIfNested);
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

  check_varB(opt) {
    if (opt === 'if' && this.$model.varB < 5) { return true; }
    if (opt === 'elseif' && this.$model.varB === 5) { return true; }
  }


}
