<?php
header("Content-Type: application/json");
error_reporting(0);

session_start();
include __DIR__ . "/config.php";

// get JSON data
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["status" => "not_logged_in"]);
    exit;
}

$user_id = $_SESSION['user_id'];
$game_id = $data['game_id'];

// check duplicate
$check = $conn->query("SELECT * FROM favorites WHERE user_id='$user_id' AND game_id='$game_id'");

if ($check->num_rows > 0) {
    echo json_encode(["status" => "already_added"]);
    exit;
}

// insert
$sql = "INSERT INTO favorites (user_id, game_id) VALUES ('$user_id', '$game_id')";

if ($conn->query($sql)) {
    echo json_encode(["status" => "added"]);
} else {
    echo json_encode(["status" => "error"]);
}
?>