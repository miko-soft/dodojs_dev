import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import main from '/views/pages/examples/dd/dd-if-expression.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdIfExpressionCtrl.js?raw';



export default class DdIfExpressionCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddIf = true;
    this.setTitle('dd-if expression');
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
    this.$model.activeExample = 'dd-if-expression';
    this.a = 5;
    this.b = '88';
    this.c = 'some string čćžšđ';
    this.d = 100;
    this.e = false;
    this.f = 123.44;
    this.isActive = false;
    this.$model.x = 1000;

    this.bool1 = true;
    this.bool2 = true;
    this.bool3 = false;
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
