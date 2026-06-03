<?php
header('Content-Type: application/json');
require_once '../config.php';

$sql = "SELECT o.id, o.table_number, o.total_amount, o.status, o.created_at, 
               GROUP_CONCAT(CONCAT(i.quantity, 'x ', m.name) SEPARATOR ', ') as items 
        FROM orders o 
        LEFT JOIN order_items i ON o.id = i.order_id 
        LEFT JOIN menu_items m ON i.item_id = m.id 
        GROUP BY o.id 
        ORDER BY o.created_at DESC";

$result = $conn->query($sql);

$orders = [];
if ($result && $result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
}

echo json_encode(["status" => "success", "data" => $orders]);
$conn->close();
?>
