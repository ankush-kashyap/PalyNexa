<?php
header("Content-Type: application/json");
error_reporting(0);

session_start();
include __DIR__ . "/config.php";

$data = [];

if (isset($_SESSION['user_id'])) {

    $user_id = $_SESSION['user_id'];

    $sql = "
        SELECT games.* 
        FROM favorites 
        JOIN games ON favorites.game_id = games.id
        WHERE favorites.user_id = '$user_id'
    ";

    $result = $conn->query($sql);

    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
    }
}

echo json_encode($data);
exit;
?>