import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddClass from '/views/pages/examples/dd/dd-class.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdClassCtrl.js?raw';



export default class DdClassCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddClass = true;
    this.setTitle('dd-class');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddClass);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-class';
    this.loadSourceCode(ctrlSrc, ddClass);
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


  // add CSS classes 'my-red' and 'my-font-size' to the element dd-class="myKlases"
  runCLASS() {
    this.$model.myKlases = ['my-red', 'my-font-size'];
    this.$model.myKlases_empty = []; // empty array in combination with --replace will remove class attribute
  }


  setClass() {
    return ['my-red', 'my-font-size-small'];
  }

}
