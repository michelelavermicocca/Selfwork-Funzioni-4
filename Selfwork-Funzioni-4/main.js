function palindromo(string) {
    let remove = string.replace(/\W/g,"").toLowerCase();
    let modified = remove.split("").reverse().join("");
    return remove === modified; 
}

console.log(palindromo("i topi non avevano nipoti"));
console.log(palindromo("Le colline hanno gli occhi"));
console.log(palindromo("Lorem"));
console.log(palindromo("9999"));
console.log(palindromo("UeeU"));