// простой сервер на чистом Node.js, без внешних библиотек
// 1) раздаёт наши файлы (html, css, js)
// 2) проксирует запросы к внешнему сервису с товарами, чтобы обойти CORS и подставить логин/пароль

const http = require("http");
const fs = require("fs");
const path = require("path");
const config = require("./config.js");

const PORT = 3000;

// адрес внешнего сервиса с товарами
const EXTERNAL_SERVICE_URL = "http://exercise.develop.maximaster.ru/service/products/";

// логин и пароль берём из отдельного файла config.js
const SERVICE_LOGIN = config.SERVICE_LOGIN;
const SERVICE_PASSWORD = config.SERVICE_PASSWORD;

// какой файл каким content-type отдавать
const CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
};

const server = http.createServer((req, res) => {

    // роут-прокси: браузер стучится к нам, а мы уже ходим на внешний сервис сами
    if (req.url === "/api/products") {
        proxyToExternalService(res);
        return;
    }

    // иначе отдаём обычные статические файлы
    serveStaticFile(req, res);
});

function proxyToExternalService(res) {
    // формируем строку для Basic Auth: "логин:пароль" в base64
    const authString = Buffer.from(`${SERVICE_LOGIN}:${SERVICE_PASSWORD}`).toString("base64");

    const options = {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
            "Accept": "application/json",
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
            if (externalRes.statusCode !== 200) {
                res.writeHead(externalRes.statusCode, { "Content-Type": "application/json; charset=utf-8" });
                res.end(JSON.stringify({ error: "Сервис ответил с ошибкой " + externalRes.statusCode }));
                return;
            }

            res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
            res.end(data);
        });

    }).on("error", (err) => {
        console.log("Ошибка обращения к внешнему сервису:", err.message);
        res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "Не удалось обратиться к сервису: " + err.message }));
    });
}

function serveStaticFile(req, res) {
    // по умолчанию открываем index.html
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