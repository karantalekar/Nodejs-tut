var fs = require('fs');

// fs.mkdirSync('Backup');         //It is used to create New directory 
var fpath = 'D:\\Nodejs-tut\\Backup';   //It return's the available contect or file's
var content = fs.readdirSync(fpath)
console.log(content)

// Checks the directory is exist or not  
var dexist = fs.existsSync('Backup')
console.log(dexist);

fs.rmdirSync('Backup');
console.log("Directory was deleted");           //Directory is deleted