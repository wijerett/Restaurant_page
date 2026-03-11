

export function Menu() {
  const menuHead = document.createElement('div');
  menuHead.classList.add('menuHead');
  menuHead.appendChild(document.createTextNode('Lunch Menu'));
  content.appendChild(menuHead);

  const menuEx = document.createElement('div');
  const List = document.createElement('div');
  const itemTwo = document.createElement('div');
  const itemThree = document.createElement('div');
  const itemFour = document.createElement('div');
  const itemFive = document.createElement('div');
  const itemSix = document.createElement('div');

  List.classList.add('List');
  itemTwo.classList.add('menuList');
  itemThree.classList.add('menuList');
  itemFour.classList.add('menuList');
  itemFive.classList.add('menuList');
  itemSix.classList.add('menuList');
  menuEx.classList.add('menuItem');

  menuEx.appendChild(document.createTextNode('*All lunch items will be served with french fries, cole slaw and a pickle spear*'));
  content.appendChild(menuEx);

  itemTwo.appendChild(document.createTextNode('Turkey Sandwich on wheat, with saurkraut'));
  itemThree.appendChild(document.createTextNode('Corned beef reuben with creamy thousand island dressing'));
  itemFour.appendChild(document.createTextNode('Hot ham and cheese sandwich'));
  itemFive.appendChild(document.createTextNode('Classic American cheeseburger Winnett`s way (fried egg under the cheese)'));
  itemSix.appendChild(document.createTextNode('Breaded and fried Chicken tenders'));

  List.appendChild(itemTwo);
  List.appendChild(itemThree);
  List.appendChild(itemFour);
  List.appendChild(itemFive);
  List.appendChild(itemSix);

  content.appendChild(List);
  

}

