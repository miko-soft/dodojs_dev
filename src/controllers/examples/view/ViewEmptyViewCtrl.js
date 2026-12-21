import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import emptyview from '/views/pages/examples/view/emptyview.html?raw';
import part from '/views/pages/examples/view/test/part.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewEmptyViewCtrl.js?raw';



export default class ViewEmptyViewCtrl extends ExampleCtrl {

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
    this.loadSourceCode(ctrlSrc, emptyview);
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

  toggle_view() {
    this.shownView = !this.shownView;
    this.shownView ? this.loadView('#part', part, 'sibling') : this.emptyView('#part', 'sibling');
  }

}
