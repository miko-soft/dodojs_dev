import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/home/main.html?raw';
import footer from '/views/inc/footer.html?raw';

export default class HomeCtrl extends Controller {
  constructor(app) { super(); }

  async __loader(trx) {
    this.setTitle('DoDo Framework — Tutorial & Documentation');
    this.setDescription('Complete book-style tutorial for the Dodo JavaScript MVC framework v1.5.1. Learn routing, controllers, reactive model, directives, and more.');
    this.setKeywords('dodo, framework, javascript, MVC, SPA, tutorial, frontend, reactive');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
  }

  async __init(trx) {
    this.$model.mainClass = [''];
    this.$model.activeChapter = 0;
  }

  async __rend(trx) {
    await this.render();
  }

  async __postrend(trx) {
    if (window.hljs) {
      window.hljs.highlightAll();
    }
  }
}
