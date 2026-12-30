const h=document.querySelector("h1");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
let count = 0;
incrementButton.addEventListener("click", () => {
    count++;
    h.textContent = `number is: ${count}`;
   
}
);


decrementButton.addEventListener("click", () => {
    if(count>0)
    count--;
    h.textContent = `number is: ${count}`;
   
}
);