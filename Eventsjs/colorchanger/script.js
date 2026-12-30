const ele=document.getElementById("root");
const body=document.querySelector("body");

ele.addEventListener("click",(event)=>{
    body.style.backgroundColor=event.target.id;   
});