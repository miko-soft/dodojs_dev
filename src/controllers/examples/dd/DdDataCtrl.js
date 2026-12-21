import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddData from '/views/pages/examples/dd/dd-data.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdDataCtrl.js?raw';



export default class DdDataCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddData = true;
    this.setTitle('dd-data');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddData);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-data';
    this.myId = 'user-42';
    this.$model.category = 'electronics';
    this.$model.itemId = 101;
    this.loadSourceCode(ctrlSrc, ddData);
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


  changeCategory() {
    this.$model.category = 'books';
  }

  changeId() {
    this.$model.itemId = 999;
  }

  getRole() {
    return 'admin';
  }

}
