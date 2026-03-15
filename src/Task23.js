let str_23="Web development is fascinating";
document.write(str_23.split(" ").sort((a, b) => b.length - a.length)[0]);