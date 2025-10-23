import yotube_creator from './daughter.js';

let creters = [
  new yotube_creator("Михеев и Павлов", "miheevipavlov", "выбираю автомобиль по душе", true, "Русский", 1990000),
  new yotube_creator("Лолошка", "Loshka", "Прохождения Minecraft и летсплеи", true, "Русский", 1800000)
];

creters.forEach(element => {
  element.Show()
});