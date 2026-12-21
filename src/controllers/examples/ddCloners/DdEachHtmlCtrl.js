import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import main from '/views/pages/examples/ddCloners/dd-each-html.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdEachHtmlCtrl.js?raw';



export default class DdEachHtmlCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddEach = true;
    this.setTitle('dd-each dd-html');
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
    this.$model.activeExample = 'ddcloners-dd-each-html';
    this.fields = ['name', 'size'];

    this.$model.companies = [
      { name: 'Cloud Ltd', size: 3 },
      { name: 'Roto Ltd', size: 5 }
    ];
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

  changeCompanies() {
    this.$model.companies = [
      { name: 'ABC Ltd', size: this._rnd() },
      { name: 'Dugi Ltd', size: this._rnd() },
      { name: 'Soko Ltd', size: this._rnd() }
    ];
  }


  ddhtmlCompanies(companyKey) {
    const company = this.$model.companies[companyKey];
    let html = '';
    this.fields.forEach(field => {
      const companyField = company[field];
      html += `<td>${companyField} <button class="btn-small" style="float:right" dd-click="alertCompanyField(\'${companyField}\')">see</button></td>`;
    });
    return html;
  }


  alertCompanyField(companyField) {
    alert(companyField);
  }


  _rnd() {
    return Math.round((Math.random() * 100));
  }

}
