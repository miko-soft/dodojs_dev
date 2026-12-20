import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddChange from '/views/pages/examples/ddListeners/dd-change.html?raw';



export default class DdChangeCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddChange = true;
    this.setTitle('dd-change');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddChange);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-change';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  // update dd-switch and dd-if every time the SELECT is changed
  async runCHANGE(n, val) {
    if (n === 1) {
      this.$model.change1 = val;
    } else if (n === 2) {
      this.$model.change2 = val;
    }
  }


  onChange() {
    this.$model.changed_text = this.$elem.myProdElem.value;
  }


}
