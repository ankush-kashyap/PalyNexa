<?php
session_start();
include "config.php";

$user_id = $_SESSION['user_id'];
$data = json_decode(file_get_contents("php://input"), true);
$game_id = $data['game_id'];

$sql = "DELETE FROM favorites 
        WHERE user_id='$user_id' AND game_id='$game_id'";

if ($conn->query($sql)) {
    echo "Removed";
}
?>