import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddTextEach from '/views/pages/examples/dd/dd-text-each.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdTextEachCtrl.js?raw';



export default class DdTextEachCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }


  async __loader(trx) {
    this.setTitle('dd-text-each');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddTextEach);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }


  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-text-each';
    this.animals = ['rabbit', 'dog', 'cat', 'cow', 'aligator'];
    this.loadSourceCode(ctrlSrc, ddTextEach);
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


  printAnimal(key) {
    return `${key + 1} - ${this.animals[key]} is an animal`;
  }


  printAnimal2(val, key) {
    return `${key + 1} - ${val} is an animal`;
  }

}
