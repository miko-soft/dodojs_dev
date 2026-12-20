import { Controller } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import scrollto from '/views/pages/examples/view/scrollto.html?raw';



export default class ViewScrollToCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('scrollTo');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', scrollto);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-scrollto';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }

  toSection1() { this.scrollTo('#section1'); }
  toSection2() { this.scrollTo('#section2', { behavior: 'smooth', block: 'start' }); }
  toSection3() { this.scrollTo('#section3', { behavior: 'instant', block: 'center' }); }
  toTop() { this.scrollTo('#scrollto-top'); }

}
