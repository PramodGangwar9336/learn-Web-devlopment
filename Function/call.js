// function boldia(){
//       console.log("boldia");

// }

// function hello(){
// //   console.log("hello");
// // }

// // function bolo(callback){
// // console.log("bolo");
// //    callback();
// //   console.log("hello bolo");

// // }

// // // bolo(hello);
// // bolo(boldia);

// function add(num1,num2){
//   return num1+num2;
// }
// function div(num1,num2){
//   return num1/num2;
// }
// function mul(num1,num2){
//   return num1*num2;
// }function sub(num1,num2){
//   return num1-num2;
// }


// function calculator(num1,num2,callback){
//   const result = callback(num1,num2);
//  console.log(result);
// }

// calculator(10,20,div);


// const app=[10,20,30,40,50];


//  const appp=app.forEach((app) => {
//    console.log(app);
//  });
 

// const app=[10,20,30,40,50];

// const file=app.filter((num)=>num>2);
// console.log(file);

// const map=app.map((num)=>num*2);
// console.log(map);


// const app=[10,20,30,40,50];

//  const sum=app.reduce((accumulator,currentValue)=>{
//   return accumulator+currentValue;
// },0)

   
// console.log(sum);


// const app=[10,10,20,30,20,30,40,50,{name:"Pramd",age:18},{name:"Pramd",age:18},{name:"Pramd",age:18}];

// const set=new Set(app);
// console.log(set);


const app = [10, 10, 20, 30, 20, 30, 40, 50, {name: "Pramd", age: 18}, {name: "Pramd", age: 18}, {name: "Pramd", age: 18}];

const uniqueStrings = new Set(app.map(item => JSON.stringify(item)));
const uniqueArray = Array.from(uniqueStrings, item => JSON.parse(item));
const finalSet = new Set(uniqueArray);

console.log(finalSet);
