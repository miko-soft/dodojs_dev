import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/tutorial/index.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-tutorial.html?raw';

export default class TutorialIndexCtrl extends Controller {
  constructor(app) { super(); }

  async __loader(trx) {
    this.setTitle('Tutorial — DoDo Framework');
    this.setDescription('Complete book-style tutorial for the DoDo JavaScript MVC framework. Table of contents for all 10 chapters.');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-tutorial', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = [''];
    this.$model.activeChapter = 0;
  }

  async __rend(trx) {
    await this.render();
  }
}
