import { corelib } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import loadJS from '/views/pages/examples/view/loadJS.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewLoadJSCtrl.js?raw';



export default class ViewLoadJSCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('loadJS');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', loadJS);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-loadjs';
    this.loadSourceCode(ctrlSrc, loadJS);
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
    this.unloadAllJS_test();
    this.$model.ctrlSrc = '';
    this.$model.viewSrc = '';
  }


  popup() {
    $.notify('Hello Dodo, nice to meet you.');
    window.swal({
      icon: 'success',
      text: 'Hello DoDo. How are you?',
    });
  }

  // button function
  async loadJS_test() {
    console.info('Loading... Please wait.');
    this.loadJS('https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js', { isModule: false, isDefer: false, isLazy: true }); // must be loaded before notify.min.js because notify require jQuery
    await corelib.util.sleep(400);
    this.loadJS('https://cdnjs.cloudflare.com/ajax/libs/notify/0.4.2/notify.min.js', { isModule: false, isDefer: false, isLazy: true });
    this.loadJS('https://cdnjs.cloudflare.com/ajax/libs/sweetalert/2.1.2/sweetalert.min.js', { isModule: false, isDefer: false, isLazy: true });
    await corelib.util.sleep(400);
    console.info('Scripts are loaded. Now click on the POPUP button.');
  }

  unloadAllJS_test() {
    const opts = {
      isModule: false,
      isDefer: false,
      isLazy: true
    };
    this.unloadAllJS(opts);
    corelib.navig.reload();
  }

  unloadSweetalert_test() {
    this.unloadJS('https://cdnjs.cloudflare.com/ajax/libs/sweetalert/2.1.2/sweetalert.min.js');
  }

}
