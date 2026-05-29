<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

$conn = mysqli_connect(
    "sql113.infinityfree.com",
    "if0_42025650",
    "Ankush052006",
    "if0_42025650_gamingdb"
);

if (!$conn) {
    die("ERROR: " . mysqli_connect_error());
}