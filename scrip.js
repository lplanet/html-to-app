console.log("Hello, World!");

let h1 = document.querySelector('h1');

h1.innerText += "from JS";
h1.style.color = 'red';

let h2 = document.createElement('h2');
h2.innerText = "Welcome to my DOM";
h2.className = "subtitle";
h1.after(h2);


let h3 = document.createElement('h3');
h3.innerText = new Date().toLocaleTimeString();

h2.after(h3);

setInterval(() => {
    h3.innerText = new Date().toLocaleTimeString();
}, 1000);


const list = document.querySelector('ul');
const firstElement = list.firstElementChild;
console.log(`Suppression le premier élément de valeur <${firstElement.innerText}> de la liste`);
firstElement.remove();

const new_i = document.createElement('li');
new_i.innerText = "item 3";
console.log(`Ajout d'un élément de valeur <${new_i.innerText}> à la liste`);
list.append(new_i);

const caption = document.querySelector('caption');
caption.innerText += " - Updated";
caption.style.fontStyle = "italic";
caption.style.textDecoration = "underline";
caption.style.color = "grey";
caption.style.backgroundColor = "lightgrey";


