import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddCheckedCheckboxes from '/views/pages/examples/dd/dd-checked-checkboxes.html?raw';



export default class DdCheckedCheckboxesCtrl extends Controller {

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
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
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
