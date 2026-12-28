function boldia(){
      console.log("boldia");

}

function hello(){
  console.log("hello");
}

function bolo(callback){
console.log("bolo");
   callback();
  console.log("hello bolo");

}

// bolo(hello);
bolo(boldia);