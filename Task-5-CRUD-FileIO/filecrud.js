const fs = require("node:fs")


fs.writeFileSync("./task.txt","study")

const store = fs.readFileSync("./task.txt","utf8")
console.log(store);