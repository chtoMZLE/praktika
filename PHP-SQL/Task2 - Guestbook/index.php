<?php
require 'logic.php';

/** @var array $entries */
/** @var string $error */
?>

<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Гостевая книга</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
 
<h1>Гостевая книга</h1>
 
<?php foreach ($entries as $entry): ?>
    <div class="entry">
        <div class="entry-header">
            <span><?php echo htmlspecialchars($entry[0]); ?></span>
            <span class="entry-author"><?php echo htmlspecialchars($entry[1]); ?></span>
        </div>
        <div>
            <?php echo nl2br(htmlspecialchars($entry[2])); ?>
        </div>
    </div>
<?php endforeach; ?>
 
<?php if (empty($entries)): ?>
    <p>Пока нет ни одного сообщения. Будьте первым!</p>
<?php endif; ?>
 
<form method="post" action="index.php">
 
    <?php if ($error !== ""): ?>
        <p class="error"><?php echo htmlspecialchars($error); ?></p>
    <?php endif; ?>
 
    <input type="text" name="name" placeholder="Имя">
    <textarea name="message" placeholder="Ваше сообщение"></textarea>
    <br>
    <button type="submit">Отправить</button>
</form>
 
</body>
</html>