import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import main from '/views/pages/examples/ddCloners/dd-each2complex.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdEach2ComplexCtrl.js?raw';



export default class DdEach2ComplexCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('dd-each2 complex');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', main);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddcloners-dd-each2complex';
    this.users = [
      {
        first_name: 'Peter', companies: [
          { name: 'Microsoft', address: '1 Microsoft Way, Redmond, WA' },
          { name: 'IBM', address: '1 New Orchard Rd, Armonk, NY' }

        ]
      },
      {
        first_name: 'John', companies: [
          { name: 'Google', address: '123 Main St, Anytown, USA' },
          { name: 'Yahoo', address: '123 Main St, Anytown, USA' }
        ]
      }
    ];
    this.loadSourceCode(ctrlSrc, main);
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
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

}
