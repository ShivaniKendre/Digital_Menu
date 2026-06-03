<?php
header('Content-Type: application/json');
require_once '../config.php';

// Decode JSON from frontend
$data = json_decode(file_get_contents("php://input"));

if (isset($data->table_number) && isset($data->total_amount) && isset($data->items)) {
    $table_number = $conn->real_escape_string($data->table_number);
    $total_amount = $conn->real_escape_string($data->total_amount);
    
    // Create new order, simulating payment success immediately
    $sql = "INSERT INTO orders (table_number, total_amount, status, payment_status) VALUES ('$table_number', '$total_amount', 'New', 'Paid')";
    
    if ($conn->query($sql) === TRUE) {
        $order_id = $conn->insert_id;
        
        foreach ($data->items as $item) {
            $item_id = $conn->real_escape_string($item->id);
            $qty = $conn->real_escape_string($item->quantity);
            $sql_item = "INSERT INTO order_items (order_id, item_id, quantity) VALUES ('$order_id', '$item_id', '$qty')";
            $conn->query($sql_item);
        }
        
        echo json_encode(["status" => "success", "message" => "Order placed successfully!", "order_id" => $order_id]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error creating order."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid input data."]);
}

$conn->close();
?>
