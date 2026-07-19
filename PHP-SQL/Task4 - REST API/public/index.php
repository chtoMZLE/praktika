<?php

use App\ProductRepository;
use App\ProductValidator;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Factory\AppFactory;
use Slim\Exception\HttpNotFoundException;

require __DIR__ . '/../vendor/autoload.php';

$app = AppFactory::create();

$app->setBasePath('/public');

function jsonResponse(Response $response, $data, int $status = 200): Response
{
    $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE));
    return $response
        ->withHeader('Content-Type', 'application/json; charset=utf-8')
        ->withStatus($status);
}

// GET /api/products/ - список товаров
$app->get('/api/products/', function (Request $request, Response $response) {
    $repository = new ProductRepository();
    $products = $repository->getAll();

    return jsonResponse($response, $products, 200);
});

// GET /api/products/12345/ - один товар
$app->get('/api/products/{id}/', function (Request $request, Response $response, array $args) {
    $id = (int)$args['id'];
    $repository = new ProductRepository();
    $product = $repository->getById($id);

    if ($product === null) {
        return jsonResponse($response, ['error' => 'Товар не найден'], 404);
    }

    return jsonResponse($response, $product, 200);
});

// POST /api/products/ - создать товар
$app->post('/api/products/', function (Request $request, Response $response) {
    $data = json_decode((string)$request->getBody(), true);

    if (!is_array($data)) {
        return jsonResponse($response, ['error' => 'Некорректный JSON в теле запроса'], 400);
    }

    $errors = ProductValidator::validate($data);

    if (!empty($errors)) {
        return jsonResponse($response, ['errors' => $errors], 400);
    }

    $repository = new ProductRepository();
    $newId = $repository->create($data);
    $newProduct = $repository->getById($newId);

    return jsonResponse($response, $newProduct, 201)
        ->withHeader('Location', "/api/products/{$newId}/");
});

// PUT /api/products/12345/ - обновить товар
$app->put('/api/products/{id}/', function (Request $request, Response $response, array $args) {
    $id = (int)$args['id'];
    $repository = new ProductRepository();

    if ($repository->getById($id) === null) {
        return jsonResponse($response, ['error' => 'Товар не найден'], 404);
    }

    $data = json_decode((string)$request->getBody(), true);

    if (!is_array($data)) {
        return jsonResponse($response, ['error' => 'Некорректный JSON в теле запроса'], 400);
    }

    $errors = ProductValidator::validate($data);

    if (!empty($errors)) {
        return jsonResponse($response, ['errors' => $errors], 400);
    }

    $repository->update($id, $data);
    $updatedProduct = $repository->getById($id);

    return jsonResponse($response, $updatedProduct, 200);
});

// DELETE /api/products/12345/ - удалить товар
$app->delete('/api/products/{id}/', function (Request $request, Response $response, array $args) {
    $id = (int)$args['id'];
    $repository = new ProductRepository();

    $deleted = $repository->delete($id);

    if (!$deleted) {
        return jsonResponse($response, ['error' => 'Товар не найден'], 404);
    }

    // 204 No Content - тело ответа должно быть пустым
    return $response->withStatus(204);
});

// если маршрут вообще не найден - 404 в формате JSON, а не HTML-страница Slim по умолчанию
$app->map(['GET', 'POST', 'PUT', 'DELETE'], '/{routes:.+}', function (Request $request, Response $response) {
    throw new HttpNotFoundException($request);
});

// единая обработка ошибок - в том числе неотловленных исключений (например, обрыв связи с БД)
$errorMiddleware = $app->addErrorMiddleware(true, true, true);
$errorMiddleware->setDefaultErrorHandler(function (
    Request $request,
    Throwable $exception
) use ($app) {
    $response = $app->getResponseFactory()->createResponse();

    $status = $exception instanceof HttpNotFoundException ? 404 : 500;

    $message = $status === 404
        ? 'Ресурс не найден'
        : 'Внутренняя ошибка сервера: ' . $exception->getMessage();

    return jsonResponse($response, ['error' => $message], $status);
});

$app->run();
