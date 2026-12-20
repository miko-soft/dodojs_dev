import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddHref from '/views/pages/examples/ddListeners/dd-href.html?raw';



export default class DdHrefCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddHref = true;
    this.setTitle('dd-href');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddHref);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-href';
    this.pageURL = '/dd/dd-text';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  setUrl() {
    return '/dd/dd-elem';
  }


  // show the history
  historyData() {
    console.log('window.history::', window.history);
  }

}
