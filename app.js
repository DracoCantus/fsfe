const http = require('http');

http.createServer(function(req, res) {
	res.write("On the way to being a full stack engineer! New line to verify that GitHub authorization works.")
	res.end();
}).listen(3000);

console.log("Server started on port 3000");
