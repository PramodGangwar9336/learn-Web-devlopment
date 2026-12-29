

const elementGp = document.getElementById('Gp');
const elementpp = document.getElementById('pp');
const elementcc = document.getElementById('cc');


// bubbling phase
// elementGp.addEventListener('click', (event)=> {
//     event.target.textContent = 'Clicked';
//     console.log('Gp');
// },false);

// elementpp.addEventListener('click', (event)=> {
//     event.target.textContent = 'Clicked';
//     console.log('pp');
// },false);

// elementcc.addEventListener('click', (event)=> {
//     event.target.textContent = 'Clicked';
//     console.log('cc');
// },false);


// capture phase
elementGp.addEventListener('click', (event)=> {
    event.target.textContent = 'Clicked';
    console.log('Gp');
},true);

elementpp.addEventListener('click', (event)=> {
    event.target.textContent = 'Clicked';
    console.log('pp');
},true);

elementcc.addEventListener('click', (event)=> {
    event.target.textContent = 'Clicked';
    console.log('cc');
},true);



