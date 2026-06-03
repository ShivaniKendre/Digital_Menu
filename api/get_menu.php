<?php
header('Content-Type: application/json');
require_once '../config.php';

$sql = "SELECT * FROM menu_items";
$result = $conn->query($sql);

$items = [];
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
}

echo json_encode(["status" => "success", "data" => $items]);
$conn->close();
?>
