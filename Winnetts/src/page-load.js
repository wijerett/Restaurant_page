
import farm from "./farm.jpg";





const myFarm = new Image();


export function pageLoad() {
  content.appendChild(document.createTextNode("Welcome to Winnett's"));
  myFarm.src = farm;
  content.appendChild(myFarm);
  
  return content;
  
};





