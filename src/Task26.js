let str_26="Hello World";
let vowels= {
    "a": 1,
    "e": 2,
    "i": 3,
    "o": 4,
    "u": 5
};
document.write(str_26.replace(/[aeiou]/g,(char)=>vowels[char]))
