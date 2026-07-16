const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const EXTERNAL_SERVICE_URL = "http://exercise.develop.maximaster.ru/service/cpu/";

const { SERVICE_LOGIN, SERVICE_PASSWORD } = require("./config.js");

const CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
};

const server = http.createServer((req, res) => {
    if (req.url === "/api/cpu") {
        proxyToExternalService(res);
        return;
    }

    serveStaticFile(req, res);
});

function proxyToExternalService(res) {
    const authString = Buffer.from(`${SERVICE_LOGIN}:${SERVICE_PASSWORD}`).toString("base64");

    const options = {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
            "Accept": "*/*",
            "Authorization": `Basic ${authString}`
        }
    };

    http.get(EXTERNAL_SERVICE_URL, options, (externalRes) => {
        console.log("Ответ внешнего сервиса, статус:", externalRes.statusCode);
        let data = "";

        externalRes.on("data", (chunk) => {
            data += chunk;
        });

        externalRes.on("end", () => {
            res.writeHead(200, {
                "Content-Type": "text/plain; charset=utf-8",
                "Access-Control-Allow-Origin": "*"
            });
            res.end(data);
        });

    }).on("error", (err) => {
        console.log("Ошибка обращения к внешнему сервису:", err.message);
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("0");
    });
}

function serveStaticFile(req, res) {
    let filePath = req.url === "/" ? "/index.html" : req.url;
    filePath = path.join(__dirname, filePath);

    const ext = path.extname(filePath);
    const contentType = CONTENT_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Файл не найден: " + filePath);
            return;
        }
        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
    });
}

server.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});