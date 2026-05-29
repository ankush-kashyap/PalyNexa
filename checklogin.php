<?php
session_start();
include "config.php";

if (isset($_SESSION['user_id'])) {
    $user_id = $_SESSION['user_id'];

    $sql = "SELECT username FROM users WHERE id='$user_id'";
    $result = $conn->query($sql);
    $user = $result->fetch_assoc();

    echo json_encode([
        "loggedIn" => true,
        "username" => $user['username']
    ]);
} else {
    echo json_encode([
        "loggedIn" => false
    ]);
}
?>