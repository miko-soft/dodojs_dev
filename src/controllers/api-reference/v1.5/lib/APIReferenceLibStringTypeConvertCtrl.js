import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import main from '/views/pages/api-reference/v1.5/lib/stringtypeconvert.html?raw';
import footer from '/views/inc/footer.html?raw';

export default class APIReferenceLibStringTypeConvertCtrl extends Controller {
  constructor(app) { super(); }
  async __loader(trx) {
    this.setTitle('DoDo API Reference v1.5: stringTypeConvert');
    this.loadView('#navbar', navbar);
    this.loadView('#main', main);
    this.loadView('#footer', footer);
  }
  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
  }
  async __postrend() {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy() {
    this.$model.mainClass = [''];
  }
}
