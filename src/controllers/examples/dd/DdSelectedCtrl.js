import { Controller } from '@mikosoft/dodo';
import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddSelected from '/views/pages/examples/dd/dd-selected.html?raw';



export default class DdSelectedCtrl extends Controller {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddSelected = true;
    this.setTitle('dd-selected');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#main', ddSelected);
    this.loadView('#footer', footer);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'dd-selected';
    this.$model.user_names = ['Tin']; // initial value for the dd-selected
  }

  async __rend(trx) {
    await this.render();
  }

  async __destroy(trx) {
    this.$model.mainClass = [''];
    this.$model.activeExample = '';
  }


  setUserNames() {
    this.$model.user_names = ['Rin', 'Pin'];
  }

  setPositions() {
    this.$model.positions = 'cto';
  }

  setAnimal(anim) {
    return anim;
  }

}
