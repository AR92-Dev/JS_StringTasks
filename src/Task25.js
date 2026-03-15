let str_25 = "mississippi";
let object = str_25.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;

}, {});

document.write(JSON.stringify(object));