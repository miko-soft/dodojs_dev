import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import main from '/views/pages/examples/dd/dd-text-ternary.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdTextTernaryCtrl.js?raw';



export default class DdTextTernaryCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('dd-text ternary');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-text-ternary';
    this.isActive = false;
    this.a = 10;
    this.$model.b = 20;
    this.product = { size: 25 };
    this.loadSourceCode(ctrlSrc, main);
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

}
