import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddCheckedRadios from '/views/pages/examples/dd/dd-checked-radios.html?raw';



export default class DdCheckedRadiosCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddChecked = true;
    this.setTitle('dd-checked (radios)');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddCheckedRadios);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-checked-radios';
    this.$model.pet = 'rabbit'; // initial value for the dd-checked
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  setPet() {
    this.$model.pet = 'dog';
  }


  setNumber() {
    this.$model.number = '3'; // must be a string
  }


  selectUser(usr) {
    return usr; // Marko
  }

}
