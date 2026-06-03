<?php
header('Content-Type: application/json');
require_once '../config.php';

$stats = [
    "pending_orders" => 0,
    "today_revenue" => 0,
    "total_orders" => 0,
    "live_dishes" => 0
];

$res = $conn->query("SELECT COUNT(*) as count FROM orders WHERE status IN ('New', 'Confirmed')");
if($res) { $stats['pending_orders'] = $res->fetch_assoc()['count']; }

$res = $conn->query("SELECT SUM(total_amount) as sum FROM orders WHERE DATE(created_at) = CURDATE()");
if($res) { $stats['today_revenue'] = $res->fetch_assoc()['sum'] ?? 0; }

$res = $conn->query("SELECT COUNT(*) as count FROM orders");
if($res) { $stats['total_orders'] = $res->fetch_assoc()['count']; }

$res = $conn->query("SELECT COUNT(*) as count FROM menu_items");
if($res) { $stats['live_dishes'] = $res->fetch_assoc()['count']; }

echo json_encode(["status" => "success", "data" => $stats]);
$conn->close();
?>
