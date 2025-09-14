var path = require("path");
var http = require("http");
http
  .createServer((req, res) => {
    let ext = path.extname("./file.txt");
    let basename = path.basename("./file.txt");

    console.log(ext);
    console.log(basename);
    console.log(__filename);
    console.log(__dirname);
    res.write("Start");
    res.end();
  })
  .listen(4000, () => {
    console.log("Server started.......");
  });
