import { Controller } from '@mikosoft/dodo';
import sourceCodeHtml from '/views/inc/source-code.html?raw';

export default class ExampleCtrl extends Controller {
  loadSourceCode(ctrlSrc, viewSrc) {
    this.$model.ctrlSrc = ctrlSrc;
    this.$model.viewSrc = viewSrc;
    this.loadView('#source-code', sourceCodeHtml);
  }
}
