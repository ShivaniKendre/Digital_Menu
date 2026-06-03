

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";



CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `table_number` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` enum('New','Confirmed','Preparing','Served') DEFAULT 'New',
  `payment_status` enum('Pending','Paid') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


INSERT INTO `orders` (`id`, `table_number`, `total_amount`, `status`, `payment_status`, `created_at`) VALUES
(7, 1, 298.00, 'Served', 'Paid', '2026-04-07 16:47:49'),
(8, 1, 447.00, 'Preparing', 'Paid', '2026-04-09 12:43:18'),
(9, 1, 420.00, 'Served', 'Paid', '2026-04-10 08:21:20'),
(10, 1, 496.00, 'New', 'Paid', '2026-05-27 18:08:17'),
(11, 1, 608.00, 'New', 'Paid', '2026-05-27 18:27:26'),
(12, 1, 720.00, 'New', 'Paid', '2026-05-27 18:36:05');


ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);


ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;
COMMIT;

