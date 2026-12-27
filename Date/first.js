// let ne=new Date();
// console.log(ne.toString());
// console.log(ne.getMonth());




function sum(...arr){
    let num=0;
    for(const nums of arr){
        num=num+nums;
    }
    console.log(num);
    

}
sum(10,20,30);

sum(10,20,30,88,65);
sum(10,20,30,50,52);