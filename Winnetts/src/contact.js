


export function Contact() {
  const contHead = document.createElement('div');
  contHead.classList.add('contHead');
  contHead.appendChild(document.createTextNode('Contact Us!'));
  content.appendChild(contHead);

  const contItemOne = document.createElement('div');
  contItemOne.classList.add('contItems');
  contItemOne.appendChild(document.createTextNode('Jeremy-555-0165'));
  content.appendChild(contItemOne);

  const contItemTwo = document.createElement('div');
  contItemTwo.classList.add('contItems');
  contItemTwo.appendChild(document.createTextNode('Allie-567-8989'));
  content.appendChild(contItemTwo);
}