 function countWords(str) {
  let count = 0;
  let inWord = false;  

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (ch !== ' ' && !inWord) {
      
      count++;
      inWord = true;
    } else if (ch === ' ') {
     
      inWord = false;
    }
  }

  return count;
}

console.log(countWords("Hello wor ld!"));          