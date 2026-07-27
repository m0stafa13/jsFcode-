"use strict"
//! Converting string to int
function convertNum(num){
    let intNum =Number(num)
    console.log(intNum+7);
}
// convertNum("123")

//! checking the value is truthy or falsy
function checking(val){
    if (val) {
        console.log("valid");
        
    }else{
        console.log("invalid");
        
    }
}
// checking(0)
//! print nun even number using continue 
function printNunEven(){
    for(let i =0 ;i<10 ;i++){
    if(i%2==0) continue 
    {
        console.log(i);
    }
}
}
// printNunEven()
//! even num from array using filter

function printEven(){
    let arr = [1,2,3,4,5,6,7,8,9,90]
    let even=  arr.filter((e)=>{
    return e%2===0
})
console.log(even);
}
// printEven()


//! Marge two array 

function margeArray(){
let arr1 =[1,2,3,4]
let arr2=[5,6,7,8,9]
let margeArr =[...arr1,...arr2]
console.log(margeArr);

}
// margeArray()

//! day of the week
function showDay(){
    let day = 3
switch (day)
{
    case 1 :
        console.log("Saturday");
        break;
    case 2 :
        console.log("Monday");
        break;
    case 3 :
        console.log("Tuesday");
        break;
    case 4 :
        console.log("Wednesday");
        break;
    case 5 :
        console.log("Thursday");
        break;
    case 6 :
        console.log("Friday");
        break;
    default :
        console.log("Sunday");
        break;
}
}
// showDay()

//! return length of array item using map 
function itemLength(){
    let arr =['a', 'be4', '4352345f', '4d', 'e63', '2f', '5g']
arr.map((a)=>{
console.log(a.length);
})
}
// itemLength()

//! check number divisible 5 ,3
function checkNumber(){
    let num =30
if (num%3==0 && num%5==0 ){
    console.log("Divisible by both");
}else{
    console.log("cant divisible by both");
}
}
// checkNumber()
//! return square of number 
let square = (num)=>{
    return num*num
}
// console.log(square(4));

//! return user information from object 
let userInfo ={
    userName :"mostafa",
    age :21
}
function returnUserInfo(data){
    let  {userName ,age}=data
   return (userName + " is "+age);
}
// console.log(returnUserInfo(userInfo));

//! accept multi parameters return sum 
function sum (...num){
    let arrOfNum =num
    let sumOfNum =0;
    for (let i =0 ; i <arrOfNum.length ;i++){
        sumOfNum+=arrOfNum[i]
    }
    return sumOfNum;
} 
// console.log(sum(1,2,3,4,5));

//! return success after 3 sec
function success (){
    setTimeout(() => {
        console.log("success");
        // cant return it ==> js can not waiting 
        // return "success"
    }, 3000);
}
// success()

//! find largest number in the array 
let num = [1,2,3,4,5,6,77,8,100,9,53,4,3]
function largestNum(num){
    let arr= num
    let largest =0;
    for (let i = 0 ; i <arr.length ; i++){
        
        if (arr[i]>largest){
            largest =arr[i];
        }
    }
    return largest 
}
// console.log(largestNum(num));

//! return object keys 

let object ={
    userName :"mostafa",
    age :21
}
function objKey (obj){
    return Object.keys(obj)
}
// console.log(objKey(object));

//! split text to array 

function splitText (index)
{
    return index.split(' ')
    
}
// console.log(splitText("it is hello world"));




//!Essay Questions

/*
    Q1-  for     ==> for is looping in js use it to loop in array and in it i can use conditions and it has limit i can put it 
        forEach ==> array method looping on array and can do another array method in the same time 
========================================================================================================================
    Q2- hoisting ==> hoisting is imagine you taking all variables before running and put it in the laxical scope 
    {
    console.log(c);   == undefined
    var c =5          var c ==> will be in laxical scope 

    }
    only with var but it wark with some functions

    Temporal Dead Zone ==> area you cant use the variable in it (before Initialization )
    example:
    {
    TDZ ==>cant usr (x) here 
    let x = 1
    }
========================================================================================================================
    Q3-   == -->compare between only values 
        === --> compare between data type and value 
========================================================================================================================
    Q4- try and catch we use it to handle the error while code working 
    try ==> my code working in try scope and if there is an exception will go to catch block
    catch ==> trying to handel the  code error 
========================================================================================================================
    Q5-  type conversion:   you convert the data type before you use it using Number() method 
    let x= "4"
    console.log(Number(x)+3)==> 7 
        coercion :   js convert the data type by itself with some operator like (- * /) but it not work with + 
    let x = "3"
    let y = "6"
    console.log(y/x) == 2
    console.log(x*y) == 18
    console.log(y-x) == 3
    console.log(y+x) == 36
*/

//! Bonus Solve the problem 

let counter =(userNum)=>{
    let data = userNum;
    return {
        increment:()=>{
        return data++
        },
        decrement:()=>{
        return data--
        },
        reset:()=>{
            data = userNum;
            return data= userNum;
        }
    }
}
// let invokeCount = counter(10)
// invokeCount.decrement()
// console.log(invokeCount.decrement());
// invokeCount.reset()
// console.log(invokeCount.reset());
// invokeCount.increment()
// console.log(invokeCount.increment());



//to see result you should uncomment the comments