const { createServer } = require("http");
const next = require("next");
const { Server } = require("socket.io");
const { parse } = require("url");

const PORT = process.env.PORT || 3000;

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
	const server = createServer((req, res) => {
		const parsedUrl = parse(req.url, true);
		handle(req, res, parsedUrl);
	});

	const io = new Server(server);

	io.on("connection", (socket) => {
		// console.log("A client connected");

		socket.on("chat message", (msg) => {
			console.log("Message received:", msg);
			io.emit("chat message", msg); // Broadcast the message to all connected clients
		});

		socket.on("disconnect", () => {
			// console.log("A client disconnected");
		});
	});

	server.listen(PORT, (err) => {
		if (err) throw err;
		console.log(`> Ready on http://localhost:${PORT}`);
	});
});
