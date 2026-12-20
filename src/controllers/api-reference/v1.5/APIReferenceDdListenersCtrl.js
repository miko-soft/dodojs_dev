import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/api-reference/v1.5/ddlisteners.html?raw';
import footer from '/views/inc/footer.html?raw';

export default class APIReferenceDdListenersCtrl extends Controller {
  constructor(app) { super(); }
  async __loader(trx) {
    this.setTitle('DoDo API Reference v1.5: DdListeners');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
  }
  async __init(trx) {
    this.$model.mainClass = ['container'];
  }
  async __postrend() {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy() {
    this.$model.mainClass = [''];
  }
}
