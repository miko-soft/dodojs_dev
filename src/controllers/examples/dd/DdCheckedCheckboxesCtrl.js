import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddCheckedCheckboxes from '/views/pages/examples/dd/dd-checked-checkboxes.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdCheckedCheckboxesCtrl.js?raw';



export default class DdCheckedCheckboxesCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddChecked = true;
    this.setTitle('dd-checked (checkboxes)');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddCheckedCheckboxes);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-checked-checkboxes';
    this.$model.user_names = ['Tin']; // initial value for the dd-checked
    this.loadSourceCode(ctrlSrc, ddCheckedCheckboxes);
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
    this.$model.user_names = ['Pin', 'Tin'];
  }


  setPositions() {
    this.$model.positions = ['engineer', 'cto'];
  }


  checkUsers(...selectedUsers) {
    return selectedUsers; // ['Pin', 'Rin']
  }


}
