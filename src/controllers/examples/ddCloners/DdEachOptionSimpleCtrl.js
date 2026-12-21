import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddEachOptionSimple from '/views/pages/examples/ddCloners/dd-each-option-simple.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdEachOptionSimpleCtrl.js?raw';



export default class DdEachOptionSimpleCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddEach = true;
    this.setTitle('dd-each-option-simple');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddEachOptionSimple);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddcloners-dd-each-option-simple';
    this.countries = ['USA', 'UK', 'Croatia', 'Germany'];
    this.loadSourceCode(ctrlSrc, ddEachOptionSimple);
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


}
