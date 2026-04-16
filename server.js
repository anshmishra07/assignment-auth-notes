require("dotenv").config();
const fs = require("fs");
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const { sequelize } = require("./src/db");
const authRoutes = require("./src/routes/auth");
const notesRoutes = require("./src/routes/notes");

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing. Add it to your .env file.");
}

const dataDirectory = path.join(__dirname, "data");
if (!fs.existsSync(dataDirectory)) {
  fs.mkdirSync(dataDirectory, { recursive: true });
}

app.use(express.json());
app.use(cookieParser());
app.use((req, _res, next) => {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H6",location:"server.js:24",message:"Incoming request before static",data:{method:req.method,originalUrl:req.originalUrl,url:req.url,path:req.path},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] incoming before static", {
    method: req.method,
    originalUrl: req.originalUrl,
    url: req.url,
    path: req.path,
  });
  next();
});
app.use(express.static(path.join(__dirname, "public")));
app.use((req, _res, next) => {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H1",location:"server.js:27",message:"Incoming request",data:{method:req.method,originalUrl:req.originalUrl,url:req.url,path:req.path},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] incoming request", {
    method: req.method,
    originalUrl: req.originalUrl,
    url: req.url,
    path: req.path,
  });
  next();
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

app.get("/", (req, res) => {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H2",location:"server.js:41",message:"Root route matched",data:{method:req.method,originalUrl:req.originalUrl,url:req.url,path:req.path},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, _res, next) => {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H3",location:"server.js:47",message:"Request fell through routes",data:{method:req.method,originalUrl:req.originalUrl,url:req.url,path:req.path},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] route fallthrough", {
    method: req.method,
    originalUrl: req.originalUrl,
    url: req.url,
    path: req.path,
  });
  next();
});

app.use((req, res, next) => {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H7",location:"server.js:74",message:"Reached default 404 boundary",data:{method:req.method,originalUrl:req.originalUrl,url:req.url,path:req.path,headersHost:req.headers.host},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] reached default 404 boundary", {
    method: req.method,
    originalUrl: req.originalUrl,
    url: req.url,
    path: req.path,
    host: req.headers.host,
  });
  next();
});

async function start() {
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H4",location:"server.js:65",message:"Start called",data:{port:PORT,pid:process.pid},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] start called", { port: PORT, pid: process.pid });
  // #region agent log
  fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H8",location:"server.js:89",message:"Startup file checks",data:{dirname:__dirname,publicIndexExists:fs.existsSync(path.join(__dirname,"public","index.html")),publicDirExists:fs.existsSync(path.join(__dirname,"public"))},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  console.log("[debug] startup file checks", {
    dirname: __dirname,
    publicIndexExists: fs.existsSync(path.join(__dirname, "public", "index.html")),
    publicDirExists: fs.existsSync(path.join(__dirname, "public")),
  });
  await sequelize.sync();
  const server = app.listen(PORT, () => {
    // #region agent log
    fetch("http://127.0.0.1:7848/ingest/09e90361-211b-4dc1-b276-ad6963f67ddf",{method:"POST",headers:{"Content-Type":"application/json","X-Debug-Session-Id":"adfd05"},body:JSON.stringify({sessionId:"adfd05",runId:"initial",hypothesisId:"H5",location:"server.js:70",message:"HTTP server listening",data:{port:PORT,pid:process.pid},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    console.log("[debug] http server listening", { port: PORT, pid: process.pid });
    console.log(`Server running on http://localhost:${PORT}`);
  });
  return server;
}

if (require.main === module) {
  start().catch((error) => {
    console.error("Server startup failed:", error);
    process.exit(1);
  });
}

module.exports = {
  app,
  start,
};
