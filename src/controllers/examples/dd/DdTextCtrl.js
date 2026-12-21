import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddText from '/views/pages/examples/dd/dd-text.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdTextCtrl.js?raw';



export default class DdTextCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddForeach = true;
    // this.$debugOpts.ddText = true;
    // this.$debugOpts.model = true;
    this.setTitle('dd-text');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddText);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-text';

    this.product = {
      name: 'Toyota',
      address: {
        city: 'London'
      },
      colors: ['red', 'green']
    };

    this.textWithHtml = '<b>some bold text</b>';

    // --pipe:
    this.longText = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard.';

    // automatic data type conversion
    this.obj4json = { x: 555 };
    this.bool = false;

    this.$model.job = {};
    this.loadSourceCode(ctrlSrc, ddText);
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
    this.$model.first_name = 'John Doe';
    if (window.hljs) window.hljs.highlightAll();
  }


  changeFirstName() {
    this.$model.first_name = 'Ann Doe';
  }


  changeJob() {
    this.$model.job = {
      country: 'Croatia'
    };
  }

}
