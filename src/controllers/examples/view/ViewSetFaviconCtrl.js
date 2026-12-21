import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import setfavicon from '/views/pages/examples/view/setfavicon.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewSetFaviconCtrl.js?raw';



export default class ViewSetFaviconCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('setFavicon');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', setfavicon);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-setfavicon';
    this.loadSourceCode(ctrlSrc, setfavicon);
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
    this.setFavicon('/favicon.png');
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

  setFaviconRed() {
    this.setFavicon('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%23e74c3c"/></svg>');
  }

  setFaviconBlue() {
    this.setFavicon('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%233498db"/></svg>');
  }

  setFaviconGreen() {
    this.setFavicon('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%232ecc71"/></svg>');
  }

  setFaviconDefault() {
    this.setFavicon('/favicon.png');
  }

}
