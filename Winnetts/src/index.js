

import { greeting } from "./restaurant.js";

import "./styles.css";
import { Home } from "./home.js";
import { Menu } from "./menu.js";
import { Contact } from "./contact.js";



Home();
document.getElementById('home').addEventListener('click', function() {
  console.log("clicked");
  content.innerHTML = "";
  Home();
  
});
document.getElementById('menu').addEventListener('click', function() {
  console.log("clicked");
  content.innerHTML = "";
  Menu();
});
document.getElementById('contact').addEventListener('click', function() {
  console.log("clicked");
  content.innerHTML = "";
  Contact();
});

console.log(greeting);
