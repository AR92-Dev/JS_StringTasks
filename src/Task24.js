let str_24 = "A man, a plan, a canal: Panama";
let str_24_1 = str_24.toLowerCase().replace(/[\W_]/g, ""); 
let str_24_2 = str_24_1.split("").reverse().join("")
    document.write(str_24_1 === str_24_2);