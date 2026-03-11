//import farm from "./farm.jpg";

const myFarm = new Image();


export function Home() {
  //myFarm.src = farm;
  //const imgBox = document.createElement('div');
  //imgBox.classList.add('imgBox');
 

  const homeBox = document.createElement('div');
  homeBox.classList.add('homeBox');

  const headerBox = document.createElement('div');
  headerBox.classList.add('headerBox');
  headerBox.appendChild(document.createTextNode('Welcome to Winnett`s Pub and Grill!'));
  homeBox.appendChild(headerBox);
  const contentBox = document.createElement('div');
  contentBox.classList.add('contentBox');
  contentBox.appendChild(document.createTextNode('The freshest cuisine around - true farm to table - also a bar full of local craft beer!'));
  homeBox.appendChild(contentBox);

  content.appendChild(homeBox);
  //imgBox.appendChild(myFarm);
  //content.appendChild(imgBox);

  const descBox = document.createElement('div');
  descBox.classList.add('descBox');
  descBox.appendChild(document.createTextNode("Winnett`s Pub and Grill is the kind of place you walk into once and never want to leave. Whether you`re settling in for a cold pint after a long day, gathering with friends for a weekend feast, or just looking for a corner booth and some good company, Winnett`s has been the heartbeat of the neighborhood since day one. We`re proud to pour an ever-rotating selection of craft beers on tap alongside your classic favorites, and our cocktail menu is anything but ordinary. Our kitchen turns out honest, hearty pub fare think slow-cooked burgers stacked high and shareable plates made for lingering over. The atmosphere? Warm, welcoming, and just the right amount of lively. Exposed brick, low lighting, and a jukebox that never disappoints set the scene for the kind of night you'll still be talking about on Monday morning. At Winnett's, we believe a great bar isn't just about what's in your glass it's about who you share it with. So pull up a stool, tell us what you're having, and let us take care of the rest. Winnett's Bar & Pub Your tab is always worth it."))
  content.appendChild(descBox);
};




