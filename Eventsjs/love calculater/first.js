// const ele=document.getElementById("first");
  const ele=document.querySelector("button");
ele.addEventListener("click",()=>{
    const girl=document.getElementById("girl");
    const boys=document.getElementById("boys");

    const result1=girl.value.length;
    const result2=boys.value.length;

    const result=(result1*result2*result1*result2)%101;

    const h=document.getElementById("res");
      h.textContent=`Resutl is: ${result}%`;


});