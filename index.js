
const http = require("http");
const fs = require("fs")
const path = require("path");
const {logUserVisit, sayHello} = require("./src/logger");

const server = http.createServer((req, res) => {
    if (req.url.startsWith("/public/js/") && req.url.endsWith(".js")) {
        const jsPath = path.join(__dirname, req.url);

        fs.readFile(jsPath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(404, {"Content-Type": "text/plain"});
                return res.end("JS file not found");
            }
            res.writeHead(200, {"Content-Type": "application/javascript"});

            return res.end(data);
        })
        return;
    }

    if (req.url.startsWith("/api/products")) {

        const jsonPath = path.join(__dirname, "/data", "products.json");

        fs.readFile(jsonPath, "utf8", (err, jsonResponse) => {
            if (err) {
                res.writeHead(404, {"Content-Type": "text/plain"});
                return res.end("JSON file not found");
            }
            res.writeHead(200, {"Content-Type": "application/json"});

            let response;

            const products = JSON.parse(jsonResponse);

            if (req.url.includes("/available")) {
                response = products.filter(product => product.status === "available");
            } else if (req.url.includes("/not-available")) {
                response = products.filter(product => product.status === "not-available");
            } else {
                response = products;
            }
            res.writeHead(200, {"Content-Type": "application/json"});
            return res.end(JSON.stringify(response));
        })
        return;
    }

    const filePath = path.join(__dirname, "public", "index.html");

    fs.readFile(filePath, "utf8", (err, html) => {

        if (err) {
            res.writeHead(500, {"Content-Type": "text/plain"});
            return res.end("Error loading index.html");
        }

        const navPath = path.join(__dirname, "html", "components", "navigation.html");
        const footerPath = path.join(__dirname, "html", "components", "footer.html");

        fs.readFile(navPath, "utf8", (err, nav) => {

            if (err) {
                res.writeHead(500, {"Content-Type": "text/plain"});
                return res.end("Error loading navigation");
            }

            fs.readFile(footerPath, "utf8", (err, footer) => {

                if (err) {
                    res.writeHead(500, {"Content-Type": "text/plain"});
                    return res.end("Error loading footer");
                }

                const variables = {
                    name: "Rade",
                    age: 48,
                    height: 183,
                    weight: 90
                }
                let result = html;

                for (const key in variables) {
                    const htmlKey = "{{ " + key + " }}";
                    result = result.replace(htmlKey, variables[key]);

                }

                result = result.replace("{{ navigation }}", nav);
                result = result.replace("{{ footer }}", footer);
                const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;


                logUserVisit(ip);
                sayHello();

                res.writeHead(200, {"Content-Type": "text/html"});
                return res.end(result);

            })

        })
    });
})
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});






