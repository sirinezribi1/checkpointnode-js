console.log("HELLO WORLD");

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end('<h1>Hello Node !!!!</h1>\n' );
}).listen(3000, () => {
  console.log("Server running at http://localho4000st:/");
});


const http = require("http");
const fs = require("fs")
const fs=require("fs");
fs.writerFileSync('welcome.txt','Hello Node')
fs.readFile('welcome.txt' , 'utf-8', (err,data)=>{
    if (err) throw err ;
  console.log(data.toString());
})