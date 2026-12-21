import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import preloadlink from '/views/pages/examples/view/preloadlink.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewPreloadLinkCtrl.js?raw';



export default class ViewPreloadLinkCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('preloadLink');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', preloadlink);
    this.loadView('#sidebar-examples', sidebar);
    this.preloadLink('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap', 'style');
    this.preloadLink('/views/pages/home/main.html', 'fetch');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-preloadlink';
    this.loadSourceCode(ctrlSrc, preloadlink);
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
