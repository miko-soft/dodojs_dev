import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import main from '/views/pages/examples/ddCloners/dd-each-doubledollar-subproperty.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdEachDoubledollarSubpropertyCtrl.js?raw';



export default class DdEachDoubledollarSubpropertyCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddModel = true;
    this.setTitle('dd-each doubledollar subproperty');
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
    this.$model.activeExample = 'ddcloners-dd-each-doubledollar-subproperty';
    this.companies = [
      { name: 'Cloud Ltd', size: 3 },
      { name: 'Roto Ltd', size: 5 },
      { name: 'Zen Ltd', size: 8 }
    ];

    this.$model.companies = [
      { name: 'Pen Ltd', size: 81 },
      { name: 'Gen Ltd', size: 82 },
      { name: 'Ren Ltd', size: 83 }
    ];

    this.$model.selectedCompany = null;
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


  selectCompany(company) {
    console.log('this.companies::', this.companies);
    console.log('this.$model.companies::', this.$model.companies);
    this.$model.selectedCompany = company;
  }

}
