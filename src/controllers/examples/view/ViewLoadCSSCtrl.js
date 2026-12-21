import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import loadcss from '/views/pages/examples/view/loadcss.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewLoadCSSCtrl.js?raw';



export default class ViewLoadCSSCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('loadCSS');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', loadcss);
    this.loadView('#sidebar-examples', sidebar);
    this.loadCSS(['https://www.w3schools.com/w3css/4/w3.css']);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-loadcss';
    this.loadSourceCode(ctrlSrc, loadcss);
  }

  async __rend(trx) {
    await this.render();
  }


  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.unloadCSS(['https://www.w3schools.com/w3css/4/w3.css']);
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

}
