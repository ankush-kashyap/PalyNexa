<?php

header("Content-Type: application/json");

error_reporting(E_ALL);
ini_set('display_errors', 1);

include __DIR__ . "/config.php";

$games = [];

$result = mysqli_query($conn, "SELECT * FROM games ORDER BY title ASC");

if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $row['features'] = json_decode($row['features']);
        $games[] = $row;
    }
}

echo json_encode($games);
exit;
?>