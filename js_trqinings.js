let numArr =  ["Mumbai", "New York", "Paris", "Sydney"];
length = numArr.length;
numArr[3];

let outputDiv = document.getElementById("output");
outputDiv.innerHTML = "";

// window.onload = function () {
//   let outputDiv = document.getElementById("output");

// //prints all elements
// numArr.forEach(num => {
//     let p = document.createElement("p"); // create p element
//     p.inneText = num; // set text to number
//     outputDiv.appendChild(p); // append p to outputDiv
// });
// };

  // use a for loop instead of forEach
  for (let i = 0; i < numArr.length; i++) {
    let li = document.createElement("li");
    li.innerText = numArr[i];   // print each element
    outputDiv.appendChild(li);
  }

  let emp = new Array("John", "Ken", "Brown", "Joy", "David");

  for(let e = 0; e <= emp.length; e++){
    let emplist = emp[e];
    console.log(emplist);
  }

  function add2(num1, num2){
    return num1 + num2;
  }

  console.log(add2(56, 67));

  //Closure - inner functions has access to outer function variables
  function outerFunction() {
    let outerVariable = "I'm from outer function";

    function innerFunction() {
      alert(outerVariable);
    }

    return innerFunction;
  }

  let innerFunc = outerFunction();
  innerFunc();

  function Counts(){
    var counter = 0;

    function increaseCounter() {
     return counter+= 1;     
    };

    return increaseCounter;    
  }

  var counter = Counts();
alert(counter());