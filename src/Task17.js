let str_17 ="example@email.com";
const regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
let isEmail=regex.test(str_17);
document.write(isEmail);