import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import plugcss from '/views/pages/examples/view/plugcss.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewPlugCSSCtrl.js?raw';



export default class ViewPlugCSSCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('plugCSS');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', plugcss);
    this.loadView('#sidebar-examples', sidebar);

    const cssRules = `
    p.green {
      font: 34px Times;
      color: green;
      font-weight: bold;
    }
    `;
    this.plugCSS(cssRules, '#my-css');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-plugcss';
    this.loadSourceCode(ctrlSrc, plugcss);
  }

  async __rend(trx) {
    await this.render();
  }


  async __postrend(trx) {
    if (window.hljs) window.hljs.highlightAll();
  }
  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.unplugCSS('#my-css');
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

}
