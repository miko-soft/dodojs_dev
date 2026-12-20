import { Controller } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import headsetters from '/views/pages/examples/view/headsetters.html?raw';



export default class ViewHeadSettersCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('HEAD Setters');
    this.setDescription('HEAD setters example.');
    this.setKeywords('dodo, examples, some keyword');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', headsetters);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-headsetters';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }

}
