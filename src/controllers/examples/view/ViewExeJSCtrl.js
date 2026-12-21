import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import exejs from '/views/pages/examples/view/exejs.html?raw';
import jsContent from '/public/js/dom-test.js?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewExeJSCtrl.js?raw';



export default class ViewExeJSCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('exeJS');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', exejs);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-exejs';
    this.loadSourceCode(ctrlSrc, exejs);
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

  async exeJS_test() {
    await this.exeJS(jsContent); // jQuery script
  }

}
