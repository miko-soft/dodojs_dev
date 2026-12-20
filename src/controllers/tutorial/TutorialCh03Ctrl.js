import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/tutorial/ch03-app.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-tutorial.html?raw';

export default class TutorialCh03Ctrl extends Controller {
  constructor(app) { super(); }

  async __loader(trx) {
    this.setTitle('Ch3: App & AppOne — DoDo Framework Tutorial');
    this.setDescription('DoDo Framework tutorial chapter 3: App & AppOne');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-tutorial', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeChapter = 3;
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
