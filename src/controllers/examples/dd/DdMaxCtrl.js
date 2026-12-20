import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddMax from '/views/pages/examples/dd/dd-max.html?raw';



export default class DdMaxCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddMax = true;
    this.setTitle('dd-max');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddMax);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-max';
    this.myMax = '100';
    this.$model.maxVal = '50';
    this.$model.maxDate = '2025-12-31';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  setMaxLow() {
    this.$model.maxVal = '10';
  }

  setMaxHigh() {
    this.$model.maxVal = '200';
  }

  getMaxDate() {
    return '2026-12-31';
  }

}
