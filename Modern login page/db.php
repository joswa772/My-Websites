<?php
$conn = new mysqli("localhost", "root", "", "my_website_db");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

echo "Connected successfully!";
?>
