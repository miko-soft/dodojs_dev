import { Controller } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import emptyview from '/views/pages/examples/view/emptyview.html?raw';
import part from '/views/pages/examples/view/test/part.html?raw';



export default class ViewEmptyViewCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('emptyView');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', emptyview);
    this.loadView('#sidebar-examples', sidebar);
    this.loadView('#part', part, 'sibling');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-emptyview';
    this.shownView = true;
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }

  toggle_view() {
    this.shownView = !this.shownView;
    this.shownView ? this.loadView('#part', part, 'sibling') : this.emptyView('#part', 'sibling');
  }

}
