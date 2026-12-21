import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import setcssvar from '/views/pages/examples/view/setcssvar.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewSetCSSVarCtrl.js?raw';



export default class ViewSetCSSVarCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('setCSSVar');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', setcssvar);
    this.loadView('#sidebar-examples', sidebar);
    this.setCSSVar('--demo-color', '#3498db');
    this.setCSSVar('--demo-size', '18px');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-setcssvar';
    this.loadSourceCode(ctrlSrc, setcssvar);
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

  setBlue() { this.setCSSVar('--demo-color', '#3498db'); }
  setRed() { this.setCSSVar('--demo-color', '#e74c3c'); }
  setGreen() { this.setCSSVar('--demo-color', '#2ecc71'); }
  setLarge() { this.setCSSVar('--demo-size', '28px'); }
  setSmall() { this.setCSSVar('--demo-size', '14px'); }

}
