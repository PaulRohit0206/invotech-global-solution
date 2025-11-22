const http = require("http");

const options = {
  method: "GET",
  host: "localhost",
  port: 3000,
  path: "/"
};

const req = http.request(options, res => {
  console.log("Health check status:", res.statusCode);
  process.exit(res.statusCode === 200 ? 0 : 2);
});

req.on("error", err => {
  console.error("Health check failed:", err.message);
  process.exit(1);
});

req.end();
