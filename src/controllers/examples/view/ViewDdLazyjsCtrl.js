import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddlazyjs from '/views/pages/examples/view/ddlazyjs.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewDdLazyjsCtrl.js?raw';



export default class ViewDdLazyjsCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.$debugOpts.ddLazyjs = true;
    this.setTitle('dd-lazyjs');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', ddlazyjs);
    this.loadView('#sidebar-examples', sidebar);
    console.log('++++++ HOOK __loader()');
  }


  async __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-ddlazyjs';
    console.log('\n++++++ HOOK __init()');
    this.loadSourceCode(ctrlSrc, ddlazyjs);
  }

  async __rend(trx) {
    await this.render();
  }

  async __postrend() {
    console.log('\n++++++ HOOK __postrend()');
    if (window.hljs) window.hljs.highlightAll();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

}
