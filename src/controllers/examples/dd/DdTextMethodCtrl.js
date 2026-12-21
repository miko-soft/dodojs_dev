import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddTextMeth from '/views/pages/examples/dd/dd-text-method.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdTextMethodCtrl.js?raw';



export default class DdTextMethodCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('dd-text method');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddTextMeth);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-text-method';
    this.$model.user = { name: 'John Doe', age: 25 };
    this.loadSourceCode(ctrlSrc, ddTextMeth);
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

  fileName(file) {
    return file + '.jpg';
  }

  calculate(a) {
    return a + 5;
  }


  getUser() {
    return this.$model.user;
  }


  getUserName() {
    return this.$model.user.name;
  }


}
