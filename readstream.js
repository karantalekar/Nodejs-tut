
var http = require('http');
var fs  = require('fs');
http.createServer((req,res)=>{
var rstream = fs.createReadStream('./file.txt');

// rstream.write();
// rstream.end()
rstream.pipe(res)
// res.write("start");
// res.end();
}).listen(5000);