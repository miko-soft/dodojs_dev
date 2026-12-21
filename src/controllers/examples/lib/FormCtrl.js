import { corelib } from '@mikosoft/dodo';
import footer from '/views/inc/footer.html?raw';
import sidebar from '/views/inc/sidebar-examples.html?raw';
import libForm from '/views/pages/examples/lib/form.html?raw';
import ExampleCtrl from '../ExampleCtrl.js';
import ctrlSrc from './FormCtrl.js?raw';



export default class FormCtrl extends ExampleCtrl {

  constructor(app) {
    super();
  }

  async __loader(trx) {
    this.setTitle('Form');
    this.setDescription('Test the Form lib.');
    this.setKeywords('dodo, examples, Form');
    this.setLang('en');
    this.loadView('#footer', footer);
    this.loadView('#main', libForm);
    this.loadView('#sidebar-examples', sidebar);
  }

  __init(trx) {
    this.$model.mainClass = ['container-fluid'];
    this.$model.activeExample = 'lib-form';
    this.testForm = new corelib.Form('testForm');
    this.testForm.debugOptions = {
      setControl: false,
      setControls: false,
      getControl: false,
      getControls: false,
      delControl: false,
      delControls: false
    };

    this.$model.autos = [];
    this.$model.plants = [];

    this.sleep = corelib.util.sleep;
    this.loadSourceCode(ctrlSrc, libForm);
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


  // full name (input-text)
  setFullName() {
    this.testForm.setControl('fullName', 'John Doe');
  }
  getFullName() {
    const fullName = this.testForm.getControl('fullName');
    console.log('fullName::', fullName);
  }
  resetFullName() {
    this.testForm.delControl('fullName');
  }


  // age (input-number)
  setAge() {
    this.testForm.setControl('age', 23);
  }
  getAge() {
    const age = this.testForm.getControl('age');
    console.log('age::', typeof age, age);
  }
  resetAge() {
    this.testForm.delControl('age');
  }


  // country (select-one)
  setCountry() {
    this.testForm.setControl('country', 'Croatia');
  }
  getCountry() {
    const country = this.testForm.getControl('country');
    console.log('country::', country);
  }
  resetCountry() {
    this.testForm.delControl('country');
  }


  // family (select-multiple)
  setFamily() {
    this.testForm.setControl('family', ['Betty', 'Lara']);
  }
  getFamily() {
    const family = this.testForm.getControl('family');
    console.log('family::', family);
  }
  emptyFamily() {
    this.testForm.delControl('family');
  }


  // jobs (checkbox)
  setJobs() {
    this.testForm.setControl('jobs', ['IT', 'Marketing']);
  }
  getJobs() {
    const jobs = this.testForm.getControl('jobs');
    console.log('selected jobs::', jobs);
  }
  emptyJobs() {
    this.testForm.delControl('jobs');
  }


  setPet() {
    this.testForm.setControl('pet', 'cat');
  }
  getPet() {
    const pet = this.testForm.getControl('pet');
    console.log('selected pet::', pet);
  }
  emptyPet() {
    this.testForm.delControl('pet');
  }


  setDesc() {
    this.testForm.setControl('desc', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
  }
  getDesc() {
    const desc = this.testForm.getControl('desc');
    console.log('desc::', desc);
  }
  emptyDesc() {
    this.testForm.delControls(['desc']);
  }


  // autos - generated options with dd-each
  generateAutos() {
    this.$model.autos = [
      { id: 1, name: 'Toyota', price: 8000 },
      { id: 2, name: 'WV', price: 4000 },
      { id: 3, name: 'BMW', price: 6000 },
      { id: 4, name: 'Fiat', price: 1000 },
      { id: 5, name: 'Audi', price: 5000 }
    ];
    this.testForm.setControl('myAuto', '4'); // set selected value
  }
  getAuto() {
    const myAuto = this.testForm.getControl('myAuto');
    console.log('myAuto::', myAuto);
  }


  // plants - generated options with dd-each
  async generatePlants() {
    this.$model.plants = [
      { id: 1, name: 'Corn', price: 8000 },
      { id: 2, name: 'Ananas', price: 4000 },
      { id: 3, name: 'Banana', price: 6000 },
      { id: 4, name: 'Potato', price: 1000 },
      { id: 5, name: 'Apple', price: 5000 }
    ];
    this.testForm.setControl('myPlant', '3'); // set selected value
  }
  getPlant() {
    const myPlant = this.testForm.getControl('myPlant');
    console.log('myPlant::', myPlant);
  }



  // set control with name="fruit.seller.name"
  setFruit() {
    const fruit = {
      name: 'apple',
      price: 22,
      seller: {
        name: 'Drog Ltd',
        city: 'London'
      }
    };

    this.testForm.setControl('fruit.name', fruit.name);
    this.testForm.setControl('fruit.seller.name', fruit.seller.name);
  }

  getFruit() {
    const form_obj = this.testForm.getControls(['fruit.name']);
    console.log('form_obj::', form_obj);
  }



  setAll() {
    this.testForm.setControls({
      fullName: 'Petar Pan',
      age: 48,
      country: 'Kenya',
      family: ['Mary', 'Betty'],
      jobs: ['IT'],
      pet: 'horse',
      desc: 'Lorem ipsum donot rea...',
      myAuto: '5',
      myPlant: '5',
      fruit: {
        name: 'indian banana',
        seller: {
          name: 'Big Joe'
        }
      }
    });
  }


  getAll() {
    const obj = this.testForm.getAllControls();
    console.log('getAll() result:', obj);
  }


  delAll() {
    this.testForm.delAllControls();
  }




}
