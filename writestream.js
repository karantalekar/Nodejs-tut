
import http from 'http';
import fs from 'fs';
http.createServer((req,res)=>{
var wstream = fs.createWriteStream('./file.txt');

wstream.write("This is updated data .");

    fs.appendFileSync('./file.txt','This is new data..')


console.log("Data has been  appended into file  ..");
res.end();

}).listen(5000);