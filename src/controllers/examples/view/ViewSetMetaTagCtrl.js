import { Controller } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import setmetatag from '/views/pages/examples/view/setmetatag.html?raw';



export default class ViewSetMetaTagCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('setMetaTag / removeMetaTag');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', setmetatag);
    this.loadView('#sidebar-examples', sidebar);
    this.setMetaTag('robots', 'index, follow');
    this.setMetaTag('og:title', 'DoDo Framework Examples');
    this.setMetaTag('og:image', '/public/img/logo.png');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-setmetatag';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.removeMetaTag('robots');
    this.removeMetaTag('og:title');
    this.removeMetaTag('og:image');
    this.removeMetaTag('og:description');
  }

  setRobotsNoindex() {
    this.setMetaTag('robots', 'noindex, nofollow');
  }

  removeRobots() {
    this.removeMetaTag('robots');
  }

  addOGDescription() {
    this.setMetaTag('og:description', 'A lightweight MVC SPA framework.');
  }

}
