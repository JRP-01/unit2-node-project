const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const db = require("./modules/db");

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Serve webpages
    if (pathname === "/" || pathname === "/index") {
        const filePath = path.join(__dirname, "public", "index.html");
        const content = fs.readFileSync(filePath, "utf8");
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(content);
    }
    else if (pathname === "/about") {
        const filePath = path.join(__dirname, "public", "about.html");
        const content = fs.readFileSync(filePath, "utf8");
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(content);
    }

    // CRUD actions
    else if (pathname === "/items" && req.method === "GET") {
        const items = db.getAllItems();
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(items));
    }
    else if (pathname === "/create" && req.method === "GET") {
        const newItem = {
            id: Date.now(),
            name: "Sample Item",
            category: "Demo"
        };
        const created = db.createItem(newItem);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(created));
    }
    else if (pathname === "/update" && req.method === "GET") {
        const id = Number(parsedUrl.query.id);
        const updated = db.updateItem(id, { name: "Updated Item" });

        if (updated) {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(updated));
        } else {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Item not found");
        }
    }
    else if (pathname === "/delete" && req.method === "GET") {
        const id = Number(parsedUrl.query.id);
        const deleted = db.deleteItem(id);

        if (deleted) {
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Item deleted");
        } else {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Item not found");
        }
    }
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});