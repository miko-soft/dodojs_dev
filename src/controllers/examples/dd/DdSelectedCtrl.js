import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddSelected from '/views/pages/examples/dd/dd-selected.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdSelectedCtrl.js?raw';



export default class DdSelectedCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddSelected = true;
    this.setTitle('dd-selected');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddSelected);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-selected';
    this.$model.user_names = ['Tin']; // initial value for the dd-selected
    this.loadSourceCode(ctrlSrc, ddSelected);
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


  setUserNames() {
    this.$model.user_names = ['Rin', 'Pin'];
  }

  setPositions() {
    this.$model.positions = 'cto';
  }

  setAnimal(anim) {
    return anim;
  }

}
