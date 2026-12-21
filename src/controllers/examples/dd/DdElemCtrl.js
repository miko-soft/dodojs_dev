import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddElem from '/views/pages/examples/dd/dd-elem.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdElemCtrl.js?raw';



export default class DdElemCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddElem = true;
    this.setTitle('dd-elem');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    await this.loadView('#navbar', navbar);
    await this.loadView('#main', ddElem);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-elem';
    this.loadSourceCode(ctrlSrc, ddElem);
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


  // toggle text color by using dd-elem
  runELEM() {
    this.toggle = !this.toggle;
    if (this.toggle) {
      this.$elem.myElem.style.color = 'blue';
    } else {
      this.$elem.myElem.style.color = 'silver';
    }
  }


}
