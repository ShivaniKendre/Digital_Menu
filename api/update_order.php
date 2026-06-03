<?php
header('Content-Type: application/json');
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (isset($data->order_id) && isset($data->status)) {
    $order_id = $conn->real_escape_string($data->order_id);
    $status = $conn->real_escape_string($data->status);
    
    $sql = "UPDATE orders SET status = '$status' WHERE id = '$order_id'";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Order updated successfully."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update order."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid input data."]);
}

$conn->close();
?>
