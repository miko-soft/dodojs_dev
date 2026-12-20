import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddPlaceholder from '/views/pages/examples/dd/dd-placeholder.html?raw';



export default class DdPlaceholderCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddPlaceholder = true;
    this.setTitle('dd-placeholder');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddPlaceholder);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-placeholder';
    this.myPlaceholder = 'Enter your name';
    this.$model.ph = 'Search here...';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  changePlaceholder() {
    this.$model.ph = 'Type to filter...';
  }

  resetPlaceholder() {
    this.$model.ph = 'Search here...';
  }

  getPlaceholder() {
    return 'Enter email address';
  }

}
