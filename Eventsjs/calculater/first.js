const form=document.querySelector('form');
const num1=document.getElementById('num1');
const num2=document.getElementById('num2');
const result=document.querySelector('h1');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const sum=Number(num1.value)+Number(num2.value);
    result.textContent=`Result is: ${sum}`;
}
);