import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddOutclick from '/views/pages/examples/ddListeners/dd-outclick.html?raw';



export default class DdOutclickCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddOutclick = true;
    this.setTitle('dd-outclick');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddOutclick);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-outclick';
    this.$model.dropdownOpen = false;
    this.$model.dropdownOpen2 = false;
    this.$model.log = 'Click outside any open panel to close it.';
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  toggleDropdown() {
    this.$model.dropdownOpen = !this.$model.dropdownOpen;
    this.$model.log = this.$model.dropdownOpen ? 'Dropdown 1 opened.' : 'Dropdown 1 closed.';
  }

  closeDropdown() {
    if (!this.$model.dropdownOpen) { return; }
    this.$model.dropdownOpen = false;
    this.$model.log = 'Dropdown 1 closed by outside click.';
  }


  toggleDropdown2() {
    this.$model.dropdownOpen2 = !this.$model.dropdownOpen2;
    this.$model.log = this.$model.dropdownOpen2 ? 'Tooltip 2 opened.' : 'Tooltip 2 closed.';
  }

  closeDropdown2() {
    if (!this.$model.dropdownOpen2) { return; }
    this.$model.dropdownOpen2 = false;
    this.$model.log = 'Tooltip 2 closed by outside click.';
  }

}
