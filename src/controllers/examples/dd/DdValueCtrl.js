import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddValue from '/views/pages/examples/dd/dd-value.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdValueCtrl.js?raw';



export default class DdValueCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddValue = true;
    // this.$debugOpts.ddChecked = true;
    this.setTitle('dd-value');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddValue);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-value';
    this.users = ['Tin', 'Rin', 'Pin'];
    this.countries = ['USA', 'UK', 'Croatia', 'Germany'];
    this.controllerFields = ['users', 'countries'];
    this.id = 0;
    this.loadSourceCode(ctrlSrc, ddValue);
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


  setValues() {
    this.$model.input_text01 = 'some text';
    this.$model.input_text_undefined;
    this.$model.input_text_obj = { a: 22 };
    this.$model.input_numberAsString = '157';
    this.$model.input_text01 = 'some text';
  }

  setCar() {
    this.$model.car = 'WV';
  }

  setUser() {
    this.$model.usersSelected = ['Rin', 'Pin'];
  }

  setCountry() {
    this.$model.countrySelected = 'Croatia';
  }


  valueNumber(n) {
    return n;
  }

  valueText(user, txt) {
    return `"${user}" ${txt}`;
  }


  // ctrlField:: users | countries
  valueUser(ctrlField) {
    return ctrlField ? ctrlField[this.id + 1] : '';
  }


}
