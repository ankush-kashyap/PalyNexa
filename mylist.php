<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My List</title>
    <link rel="stylesheet" href="./css/style2.css">
</head>

<body>

<header>
    <div class="mynav">
        <h2>🎮 My List</h2>
        <a href="index.php">← Back to Home</a>
    </div>
</header>

<div class="game-container" id="gameContainer"></div>

<script src="./js/mylist.js"></script>
</body>
</html>