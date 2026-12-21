import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import grabFileContent from '/views/pages/examples/view/grabFileContent.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewGrabFileContentCtrl.js?raw';
// import part1 from '/views/pages/examples/view/test/part1.html?raw';
// import part2 from '/views/pages/examples/view/test/part2.html?raw';
// import part3 from '/views/pages/examples/view/test/part3.html?raw';



export default class ViewGrabFileContentCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.loadView = true;
    this.setTitle('grabFileContent');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', grabFileContent);
    this.loadView('#sidebar-examples', sidebar);

    // get and load HTML strings
    const part1 = await this.grabFileContent('/views/pages/examples/view/test/part1.html'); // instead of using import part1 from '/views/pages/examples/view/test/part1.html?raw'
    this.loadView('#part1', part1, 'sibling');

    const part2 = await this.grabFileContent('/views/pages/examples/view/test/part2.html');
    this.loadView('#part2', part2, 'append');

    const part3 = await this.grabFileContent('/views/pages/examples/view/test/part3.html');
    this.loadView('#part3', part3, 'prepend');
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-grabfilecontent';
    this.loadSourceCode(ctrlSrc, grabFileContent);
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

}
