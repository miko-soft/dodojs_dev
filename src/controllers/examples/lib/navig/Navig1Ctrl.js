import { Controller, corelib } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import navig1 from '/views/pages/examples/lib/navig/navig1.html?raw';




export default class Navig1Ctrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('Navig1');
    this.setDescription('Test the Navig lib.');
    this.setKeywords('dodo, examples, Navig');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', navig1);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'lib-navig1';
    console.log('navig1::', corelib.navig);
  }

  async __rend(trx) {
    await this.render();
  }

  __destroy() {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
    console.log('Navig1 destroy');
  }



  runGOTO(url) {
    corelib.navig.goto(url);
  }

  runBACK() {
    corelib.navig.back();
  }

  runFORWARD() {
    corelib.navig.forward();
  }

  runRELOAD() {
    corelib.navig.reload();
  }

}
