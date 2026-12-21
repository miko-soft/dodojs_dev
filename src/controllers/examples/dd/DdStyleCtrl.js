import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddStyle from '/views/pages/examples/dd/dd-style.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdStyleCtrl.js?raw';



export default class DdStyleCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddStyle = true;
    this.setTitle('dd-style');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddStyle);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-style';
    this.loadSourceCode(ctrlSrc, ddStyle);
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


  // add style attribute values
  toggleSTYLE() {
    this.$model.myStajl = this.$model.myStajl ? null : { 'font-size': '28px', color: 'green' };
  }



  setStyle() {
    return { font: '13px Verdana', color: 'orangered' };
  }


}
