import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddIfGroups from '/views/pages/examples/dd/dd-if-groups.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdIfGroupsCtrl.js?raw';



export default class DdIfGroupsCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddIf = true;
    this.setTitle('dd-if groups');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddIfGroups);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-if-groups';
    this.loadSourceCode(ctrlSrc, ddIfGroups);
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


  setVars() {
    this.$model.varX = 5;
    this.$model.varY = 'Peter';
    this.$model.varZ = 10;
  }


  check_varX(opt) {
    if (opt === 'if' && this.$model.varX === 5) { return true; }
    if (opt === 'elseif1' && !this.$model.varX) { return true; }
    if (opt === 'elseif2' && this.$model.varX > 5) { return true; }
  }

  check_varY(opt) {
    if (opt === 'if' && !this.$model.varY) { return true; }
    if (opt === 'elseif' && this.$model.varY === 'Peter') { return true; }
  }

  check_varZ(opt) {
    if (opt === 'if1' && this.$model.varZ === 10) { return true; }
    if (opt === 'if2' && this.$model.varZ > 5) { return true; }
  }

}
