import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddAttr from '/views/pages/examples/dd/dd-attr.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdAttrCtrl.js?raw';



export default class DdAttrCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddAttr = true;
    this.setTitle('dd-attr');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddAttr);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-attr';
    this.$model.placeHolder = 'username';
    this.loadSourceCode(ctrlSrc, ddAttr);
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


  runATTR1() {
    this.$model.someURL = 'https://www.adsuu.com';
  }

  runATTR2() {
    this.$model.someURL = 'https://www.yahoo.com';
  }

  changePlaceholder() {
    this.$model.placeHolder = 'nutzername';
  }


  setLink(prop) {
    return { title: 'DEX8', url: 'https://www.dex8.com' }[prop];
  }

}
