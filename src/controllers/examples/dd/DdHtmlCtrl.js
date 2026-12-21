import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddHtml from '/views/pages/examples/dd/dd-html.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdHtmlCtrl.js?raw';



export default class DdHtmlCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('dd-html');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddHtml);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-html';

    this.product = {
      name: '<b style="color:green">Mercedes</b>',
    };

    // dynamic controller name dd-text="product___{{pid}}"
    this.pid = 123; // product id
    this.product_123 = '<b style="color:maroon">This is product 123</b>';
    this.product_124 = '<b style="color:orange">This is another product 124</b>';

    this.$model.job = {};

    this.$model.myHTML = '<b>bold text</b>';

    this.htmlWithDD = '<p dd-each="$model.pets --pet">{{pet}} <button dd-click="showPet(\'{{pet}}\')">show</button></p>';
    this.loadSourceCode(ctrlSrc, ddHtml);
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }

  async __postrend() {
    this.$model.pets = ['cat', 'rabbit', 'dog'];
    if (window.hljs) window.hljs.highlightAll();
  }


  showHTML(str) {
    return `<b style="color:orangered">${str}</b>`;
  }



  changeMyHtml() {
    this.$model.myHTML = '<b style="color:#00b5ed">bold text changed</b>';
  }


  changeJob() {
    this.$model.job = {
      country: '<b style="color:green">Croatia</b>'
    };
  }


  showPet(pet) {
    console.log(pet);
    alert(pet);
  }


}
