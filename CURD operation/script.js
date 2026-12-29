  
//   const element = document.getElementById("hello");
//   element.onclick = function changeText(){
//    element.textContent = "Hello, World!";
//    element.style.color = "blue";
//   }

//using event listener
const element=document.getElementById("hello");
element.addEventListener("dblclick",()=>{
    element.textContent="Hello, World!";
    element.style.color="blue";
})