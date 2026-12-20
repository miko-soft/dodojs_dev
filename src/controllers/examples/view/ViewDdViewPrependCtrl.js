import { Controller } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddView from '/views/pages/examples/view/ddview.html?raw';
import part from '/views/pages/examples/view/test/part.html?raw';



export default class ViewDdViewPrependCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.loadView = false; // debug
    this.setTitle('dd-view prepend');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', ddView);
    this.loadView('#sidebar-examples', sidebar);
    this.loadView('#main-part', part, 'prepend');
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-ddview-prepend';
    this.destination = 'prepend';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }

}
