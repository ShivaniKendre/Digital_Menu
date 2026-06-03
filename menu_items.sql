
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";



CREATE TABLE `menu_items` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `model_url` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `tag` varchar(50) DEFAULT NULL,
  `is_veg` tinyint(1) DEFAULT 1,
  `category` varchar(50) DEFAULT 'Main Course',
  `spice_level` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;



INSERT INTO `menu_items` (`id`, `name`, `description`, `price`, `model_url`, `image_url`, `tag`, `is_veg`, `category`, `spice_level`) VALUES
(1, 'Butter Chicken', 'Tender chicken simmered in a rich, creamy tomato gravy.', 240.00, 'assets/images/butter_chicken.glb', 'assets/images/Butter_chicken.png', 'Chef\'s Special', 0, 'Main Course', 2),
(2, 'Chicken Korma', 'A sweet and savory twist on the classic with fresh mango puree.', 255.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/taishiron-curry.glb', 'assets/images/Chicken_Korma.png', 'New', 0, 'Main Course', 2),
(3, 'Garlic Naan', 'Freshly baked flatbread pulled straight from the tandoor, brushed with garlic butter.', 60.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/dish.glb', 'assets/images/garlic_naan_1775394937309.png', 'Veg', 1, 'Breads', 1),
(4, 'Chicken Tikka Masala', 'Roasted marinated chicken chunks in spiced curry sauce.', 225.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/taishiron-curry.glb', 'assets/images/chicken_tikka_masala_1775394984877.png', 'Popular', 0, 'Main Course', 2),
(5, 'Palak Paneer', 'Fresh spinach cooked with cubes of Indian cheese and spices.', 210.00, 'assets/images/Palak_Paneer.glb', 'assets/images/palak_paneer_1775394909545.png', 'Veg', 1, 'Starters', 2),
(6, 'Dal Makhani', 'Rich and creamy black lentils slow-cooked overnight with spices.', 180.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/taishiron-curry.glb', 'assets/images/dal_makhani_1775394912636.png', 'Veg', 1, 'Main Course', 1),
(7, 'Crispy Samosa', 'Deep-fried pastry filled with spiced potatoes and peas.', 90.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/takoyaki-takobei.glb', 'assets/images/crispy_samosa_1775394963440.png', 'Starter', 1, 'Starters', 2),
(8, 'Lamb Rogan Josh', 'Aromatic Kashmiri lamb curry with robust flavors.', 285.00, 'https://raw.githubusercontent.com/code4fukui/xrgourmet/main/taishiron-curry.glb', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800', 'Chef\'s Special', 0, 'Main Course', 3),
(9, 'Biryani', 'Fragrant basmati rice cooked with spices and meat.', 248.00, 'assets/images/Biryani.glb', 'assets/images/biryani_1775395004055.png', 'Popular', 0, 'Main Course', 2),
(10, 'chocolate cake', 'Creamy chicken korma with naan and saffron rice.', 120.00, 'assets/images/cakes.glb', 'assets/images/Chocolate_cake.png', 'Popular', 1, 'Desserts', 1),
(11, 'Veg Pizza', 'Cheesy pizza loaded with fresh vegetables.', 199.00, 'assets/images/pizza.glb', 'assets/images/pizza.png', 'Popular', 1, 'Starters', 2),
(12, 'Veg Burger', 'Crispy veg patty with lettuce and sauces in a bun.', 149.00, 'assets/images/burger.glb', 'assets/images/burger.png', 'Popular', 1, 'Starters', 2),
(13, 'French Fries', 'Crispy golden potato fries with salt and seasoning.', 99.00, 'assets/images/french_fries.glb', 'assets/images/french_fry.png', 'Popular', 1, 'Starters', 1);

ALTER TABLE `menu_items`
  ADD PRIMARY KEY (`id`);


ALTER TABLE `menu_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;
COMMIT;
