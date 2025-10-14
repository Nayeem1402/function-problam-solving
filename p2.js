let str = "Hello World! SSThis is JavaScrAipt.";
function countUppercase(str) {
    let count = 0;
    for (const char of str) {
        if (char >= 'A' && char <= 'Z') {
            count++;
        }
    }
    return count;
}

console.log(countUppercase(str)); 