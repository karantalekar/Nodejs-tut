var figlet = require("figlet");
var http = require("http");

// http.createServer((req,res)=>{

// figlet('Hello Welcome !',function(err,data){
//     if(err) throw err;
//     // console.dir(err);
//     console.log(data);
//     return;
// })

// }).listen(3000,()=>{
//     console.log("Server started..")
// });

http
  .createServer((req, res) => {
    figlet("Hello Karan !!", function (err, data) {
      if (err) throw err;
      console.log(data);
      return;
    });
    res.write("Done.....");
    // res.end();
  })
  .listen(4000, () => {
    console.log("Server started .");
  });
