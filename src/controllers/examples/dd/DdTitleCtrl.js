import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddTitle from '/views/pages/examples/dd/dd-title.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdTitleCtrl.js?raw';



export default class DdTitleCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddTitle = true;
    this.setTitle('dd-title');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddTitle);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-title';
    this.myTitle = 'This is a tooltip from a controller property';
    this.$model.tip = 'Model-driven tooltip text';
    this.loadSourceCode(ctrlSrc, ddTitle);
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


  changeTitle() {
    this.$model.tip = 'Updated tooltip via model change';
  }

  resetTitle() {
    this.$model.tip = 'Model-driven tooltip text';
  }

  getTitle() {
    return 'Tooltip from a controller method';
  }

}
