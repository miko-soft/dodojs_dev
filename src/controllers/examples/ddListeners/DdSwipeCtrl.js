import navbar from '/views/inc/navbar.html?raw';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import ddSwipe from '/views/pages/examples/ddListeners/dd-swipe.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './DdSwipeCtrl.js?raw';



export default class DdSwipeCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    // this.$debugOpts.ddSwipe = true;
    this.setTitle('dd-swipe');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#navbar', navbar);
    this.loadView('#footer', footer);
    this.loadView('#main', ddSwipe);
    this.loadView('#sidebar-examples', sidebar);
  }

  async __init() {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'ddlisteners-dd-swipe';
    this.$model.slides = ['Slide 1 🟥', 'Slide 2 🟩', 'Slide 3 🟦', 'Slide 4 🟨'];
    this.$model.slideIndex = 0;

    this.$model.drawerOpen = false;

    this.$model.anySwipeLog = 'Swipe anywhere in the bottom box to detect direction.';
    this.loadSourceCode(ctrlSrc, ddSwipe);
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


  nextSlide() {
    const len = this.$model.slides.length;
    this.$model.slideIndex = (this.$model.slideIndex + 1) % len;
  }

  prevSlide() {
    const len = this.$model.slides.length;
    this.$model.slideIndex = (this.$model.slideIndex - 1 + len) % len;
  }


  openDrawer() {
    this.$model.drawerOpen = true;
  }

  closeDrawer() {
    this.$model.drawerOpen = false;
  }


  onAnySwipe(event) {
    // reconstruct direction from changedTouches — purely for the demo log
    this.$model.anySwipeLog = 'Swipe detected! (check console for event details)';
    console.log('dd-swipe any direction event::', event);
  }

}
