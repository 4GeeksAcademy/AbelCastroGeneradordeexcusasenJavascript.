import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";




let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

function generateRandomValue(array) {
  return array[Math.floor(Math.random() * array.length)];
}

window.onload = function () {
  console.log("Hello Rigo from the console!");

  document.querySelector('#excuse').innerHTML = generateRandomValue(who) + " " + generateRandomValue(action) + " " + generateRandomValue(what) + " " + generateRandomValue(when)

};
