// Import necessary packages
const express = require("express");
const { ExpressPeerServer } = require("peer");
const https = require("https");
const fs = require("fs");
const cors = require("cors");
const path = require("path");
// Initialize the Express app
const app = express();
// Enable Cross-Origin Resource Sharing (CORS)
// This allows your React client (running on a different port) to connect to this server
app.use(cors());
// SSL certificate options for HTTPS
const serverOptions = {
  key: fs.readFileSync(path.join(__dirname, "key.pem")),
  cert: fs.readFileSync(path.join(__dirname, "cert.pem")),
};
// Create an HTTPS server
const server = https.createServer(serverOptions, app);

// PeerJS Server
const peerServer = ExpressPeerServer(server, {
  debug: true, // Set to true for development, false for production
  allow_discovery: true,
});

// Mount the PeerJS server on the /peerjs endpoint
app.use("/peerjs", peerServer);

// Log connections to the console
peerServer.on("connection", (client) => {
  console.log(`Client connected: ${client.getId()}`);
});

peerServer.on("disconnect", (client) => {
  console.log(`Client disconnected: ${client.getId()}`);
});

// A simple root route to check if the server is running
app.get("/", (req, res) => {
  res.send("PeerJS Signaling Server is running. 🚀");
});

// Define the port the server will listen on
const PORT = 9000;

// Start the server
server.listen(PORT, () => {
  console.log(`HTTPS PeerJS server is live on port ${PORT}.`);
  console.log(`Accessible on all network interfaces.`);
});
