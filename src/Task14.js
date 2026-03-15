let str_14 = "hello world";
document.write(str_14.split(" ")
                   .map(word => word.replace(word[0], word[0].toUpperCase()))
                   .join(" "))