import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import unloadallcss from '/views/pages/examples/view/unloadallcss.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewUnloadAllCSSCtrl.js?raw';



export default class ViewUnloadAllCSSCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('unloadAllCSS');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', unloadallcss);
    this.loadView('#sidebar-examples', sidebar);
    this.loadCSS('https://www.w3schools.com/w3css/4/w3.css');
    this.loadCSS('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-unloadallcss';
    this.loadSourceCode(ctrlSrc, unloadallcss);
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
    this.unloadCSS('https://www.w3schools.com/w3css/4/w3.css');
    this.unloadCSS('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

  unloadAllCSS_test() {
    this.unloadAllCSS();
  }

}
