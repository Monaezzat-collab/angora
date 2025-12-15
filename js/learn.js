// // function , array >> assignment8 >> the first one with js
// function sayHello(){
//     //scope of code 
//     console.log("hello");
// }
// // call, invoke , fire >> to call the function
// sayHello()


// function calcSum(){
//     var x=+prompt("please enter x value")  //prompt instead of static value
//     var y=+prompt("please enter y value")
//     var sum= x+y
//     console.log(sum)
// }

// // get average of 3 numbers
// function getAverage(){
//     var firstNum=+prompt("please enter your first number")
//     var secondNum=+prompt("please enter your second number")
//     var thirdNum=+prompt("please enter your third number")
//     var average=(firstNum+secondNum+thirdNum)/3
//     console.log(average)
// }

// // with params & arguments to send a function data not a static values
// function getSum(num1,num2){  //params
//     var x =num1
//     var y = num2
//     var sum=x+y
//     // you mustn't make 2 variables >>> var sum=num1+num2
//     // console.log(sum)
//     return(sum)
// }
// console.log(getSum(20,30) )      //arguments
// // getSum(100,200)      //call the same function with different values

// //product (price , tax % , ads"fixed value")
// function getTotalPrice(price, tax, ads){ //params
//     var totalTax=tax*price
//     var totalPrice= price+totalTax+ads
//     console.log(totalPrice)
// }
// getTotalPrice(1000,.1,100)

// function types>>> declaration expression  self invoked
// declaration function  call it before||after define it (any place of code)
// function sayHello(){
//     console.log("hello")
// }
// sayHello()  //call the function

// expression function >>the difference into syntax >> we're define var
// you can't access(call || invoke) the function before you define it 
// var sayHello= function(){
//     console.log("hello")
// }
// sayHello()  //call the function

// self invoked function >>> raping ()>> ()of calling
// (function(){
//     var x=2
//     var y=3
//     console.log  (x+y)
// })()


// objects (make a simulation for  real facts)
// once you make {} this means you 'll assign an object
// var userOne={
//     userName:"ahmed",
//     userAge:23,
//     isMarried:true,
//     hasCar:true,
//     salary:30000,
//     wife :{
//         name:"amira",
//         age:21,
//         hasCar:true,
//         salary:15000,
//         son:{
//             name:"mohamed",
//             age:2,
//             salary:50,
//         }
//     },
// //create a function(method) into object
//     eat: function  (meal){
//     console.log(meal);
// },
// sayHello:function(){
//     console.log("hello");
// }
// }
// userOne.sayHello()
// userOne.eat("fish")
// console.log(userOne)
// console.log(userOne.wife)
// console.log(userOne.wife.salary)
// console.log(userOne.wife.son.name)

// userOne.salary=50000  //over ride to edit the key value of property
// delete userOne.hasCar //delete a property
// console.log(userOne)


// var product={
//     name :"iphone 17 pro max",
//     price:90000,
//     category:"mobile",
// }
// console.log(product)

//assign properties outside the object
// var mobile={}
// mobile.brand="samsung";
// mobile.version="s23 ultra";
// mobile.price=30000;
// mobile.onSale=true
// console.log(mobile)

// Array to make a list of data
// index       0      1     2      3     4       5      6  length of list is 6+1=7
// var friends=["Mona","Aya","sara","mai", "yara","Aya","mohamed" ]
// console.log(friends)
// console.log(friends.length);
// console.log(friends[3]);

// for(var i=0; i<friends.length; i++ ){
//     console.log(friends[i])
// }
// create an array of objects
var product=[
    {
        name:"iphone17 pro max",
        price:90000,
        category:"mobile",
        onSale:true,
    },
    {
        name:"iphone17 pro",
        price:80000,
        category:"mobile",
        onSale:false,

    },
    {
        name:"iphone17",
        price:75000,
        category:"mobile",
        onSale:true,

    },
    {
        name:"iphone16 pro max",
        price:70000,
        category:"mobile",
        onSale:false,

    },
    {
        name:"iphone16 pro",
        price:65000,
        category:"mobile",
        onSale:true,

    },
    {
        name:"iphone16 ",
        price:60000,
        category:"mobile",
        onSale:false,
    }
]

// console.log(product)
var cartona=``

for(var i=0; i<product.length; i++){
    cartona +=` <div class="col">
          <div class="card p-2">
            <h2>${product[i].name}</h2>
            <h3>${product[i].price}</h3>
            <div class="d-flex justify-content-between">
              <span>${product[i].category}</span>
              <span>${product[i].onSale} </span>
            </div>
          </div>
        </div>`
}
console.log(cartona);
document.getElementById("rowData").innerHTML=cartona


// array methods 15 are a function just work with array
// ArrayName.methodName() 
product.sort()  
var friends=["Mona","Aya","sara","mai", "yara","Aya","mohamed" ]
friends.sort()
console.log(friends)
