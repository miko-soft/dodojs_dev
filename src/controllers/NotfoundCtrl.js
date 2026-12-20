import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/notfound/main.html?raw';
import footer from '/views/inc/footer.html?raw';

export default class NotfoundCtrl extends Controller {
  constructor(app) { super(); }

  async __loader(trx) {
    this.setTitle('404 — Page Not Found | DoDo Framework');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
  }

  async __init(trx) {
    this.$model.mainClass = [''];
    this.$model.activeChapter = 0;
    this.$model.uri = trx.uri;
  }

  async __rend(trx) {
    await this.render();
  }
}
