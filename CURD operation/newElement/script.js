  

  const newElement = document.createElement('p');
  newElement.textContent = "Hello, World!";
  newElement.style.color = "blue";

  const element = document.getElementById("hello");

    element.after(newElement);
    