import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddSetinitial from '/views/pages/examples/dd/dd-setinitial.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdSetinitialCtrl.js?raw';



export default class DdSetinitialCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddSetinitial = true;
    this.setTitle('dd-setinitial');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddSetinitial);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-setinitial';
    this.years_old++;
    this.loadSourceCode(ctrlSrc, ddSetinitial);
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


  showInputValue() {
    // input
    console.log('years_old::', typeof this.years_old, this.years_old);
    console.log('$model.isValid::', typeof this.$model.isValid, this.$model.isValid);

    // textarea
    console.log('my_text::', typeof this.my_text, this.my_text);
    console.log('$model.my_num::', typeof this.$model.my_num, this.$model.my_num);

    // select
    console.log('my_select::', typeof this.my_select, this.my_select);
  }

}
