// function isPerfectNumber(num) {
// let sum = 0;

// console.log();

//   for (let i = 1; i < num; i++) {
//     if (num % i === 0) {
//       sum += i;
//         console.log("its a perfect number");
//     }
//     else{ console.log("not a perfect number"); }
//   }

//   return sum === num;
// }


// isPerfectNumber(28);



function isPerfectNumber(num) {

  let sum = 0;

  
  for (let i = 0; i < num; i++) {
    if (num % i === 0) {
      sum += i;
    }
  }

  if (sum === num) {
    console.log("its a perfect number");
  } else {
    console.log("not a perfect number");
  }
}


isPerfectNumber(-6)