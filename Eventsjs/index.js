const element = document.getElementById('Parent');
element.addEventListener('click', (event)=> {
    event.target.textContent = 'Clicked';

})