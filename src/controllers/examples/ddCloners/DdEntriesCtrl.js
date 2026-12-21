import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddEntries from '/views/pages/examples/ddCloners/dd-entries.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdEntriesCtrl.js?raw';



export default class DdEntriesCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('dd-entries');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddEntries);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddcloners-dd-entries';
    this.user = {
      name: 'John Doe',
      age: 32,
      city: 'Berlin',
      role: 'admin',
      company: {
        name: 'Microsoft',
        address: '1 Microsoft Way, Redmond, WA'
      },
      pets: [
        { name: 'dog', age: 3 },
        { name: 'cat', age: 2 },
        { name: 'rabbit', age: 1 }
      ]
    };
    this.loadSourceCode(ctrlSrc, ddEntries);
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
