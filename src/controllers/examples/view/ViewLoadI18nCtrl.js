import { corelib } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import loadI18n from '/views/pages/examples/view/loadI18n.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './ViewLoadI18nCtrl.js?raw';


export default class ViewLoadI18nCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  __loader(trx) {
    this.setTitle('dd-i18n');
    this.setDescription('The examples which shows how to use the DoDo Framework.');
    this.setKeywords('dodo, examples');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', loadI18n);
    this.loadView('#sidebar-examples', sidebar);
    this.loadI18n('en');
  }

  __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'view-loadi18n';
    this.$model.lang = trx.query.lang || 'en';

    this.setPageLanguage(this.$model.lang);

    corelib.eventEmitter.on('model-change', evt => {
      if (evt.detail.modelName === 'lang') {
        const language = evt.detail.modelValue;
        this.setPageLanguage(language);
      }
    });
    this.loadSourceCode(ctrlSrc, loadI18n);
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


  setPageLanguage(language) {
    console.log('selected language::', language);
    this.setLang(language);
    this.loadI18n(language); // update $model.$i18n
    corelib.navig.goblind(`/view/loadi18n?lang=${language}`);
  }

}
