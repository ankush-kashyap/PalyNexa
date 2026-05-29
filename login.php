<?php
session_start();
include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'];
$password = $data['password'];

$sql = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();

    if (password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];

        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "wrong password"]);
    }
} else {
    echo json_encode(["status" => "user not found"]);
}
?>