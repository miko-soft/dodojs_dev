import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/tutorial/ch01-introduction.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-tutorial.html?raw';

export default class TutorialCh01Ctrl extends Controller {
  constructor(app) { super(); }

  async __loader(trx) {
    this.setTitle('Ch1: Introduction & Overview — DoDo Framework Tutorial');
    this.setDescription('DoDo Framework tutorial chapter 1: Introduction & Overview');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-tutorial', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeChapter = 1;
  }

  async __rend(trx) {
    await this.render();
  }

  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeChapter = 0;
  }
}
