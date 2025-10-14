 function removeDigits(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    
    if (ch < '0' || ch > '9') {
      result += ch;
    }
    else {}
  }

  return result;
}


console.log(removeDigits("asdf1234asdf")); 

