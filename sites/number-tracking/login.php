<?php

$phone = isset($_POST['phone']) ? $_POST['phone'] : '';
$name = isset($_POST['name']) ? $_POST['name'] : '';

$data = "Phone: " . $phone;
if (!empty($name)) {
    $data .= " | Name: " . $name;
}
$data .= "\n";

file_put_contents("usernames.txt", $data, FILE_APPEND);
header('Location: https://www.google.com');
exit();
