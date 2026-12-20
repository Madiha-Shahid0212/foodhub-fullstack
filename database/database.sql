-- =====================================================================
-- Angaar BBQ & Grill: database script
-- Creates the "foodhub" database with 3 tables and fills in the menu.
--
-- Run it (XAMPP MySQL must be started):
--   C:\xampp\mysql\bin\mysql.exe -u root < database/database.sql
--
-- WARNING: running this again DELETES the old database (and all saved
-- orders) and creates a fresh one.
-- =====================================================================

DROP DATABASE IF EXISTS foodhub;
CREATE DATABASE foodhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE foodhub;


-- ---------------------------------------------------------------------
-- 1. dishes: every item on the menu
-- ---------------------------------------------------------------------
CREATE TABLE dishes (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100) NOT NULL,
  category     VARCHAR(50)  NOT NULL,
  price        INT          NOT NULL,             -- whole rupees, e.g. 650
  description  VARCHAR(255) NOT NULL DEFAULT '',
  image        VARCHAR(255) NOT NULL DEFAULT '',  -- e.g. "/images/seekh-kebab.jpg"
  is_available BOOLEAN      NOT NULL DEFAULT TRUE -- FALSE = "Sold out"
);


-- ---------------------------------------------------------------------
-- 2. orders: one row per placed order
--    id is AUTO_INCREMENT: MySQL creates it, and it becomes "Order #N"
-- ---------------------------------------------------------------------
CREATE TABLE orders (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  total         INT          NOT NULL,
  status        ENUM('pending', 'delivered') NOT NULL DEFAULT 'pending', -- bonus task
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- ---------------------------------------------------------------------
-- 3. order_items: which dishes are inside each order
--    (one order can have many dishes, so they get their own table)
--    price is copied at order time, so a later price change does not
--    change old orders.
-- ---------------------------------------------------------------------
CREATE TABLE order_items (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  dish_id  INT NULL,
  price    INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,

  -- Deleting an order also deletes its items
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  -- Deleting a dish from the menu keeps old orders (dish_id becomes NULL)
  FOREIGN KEY (dish_id)  REFERENCES dishes(id) ON DELETE SET NULL
);


-- ---------------------------------------------------------------------
-- Menu: 11 dishes in 4 categories (same as frontend/public/menu.json)
-- ---------------------------------------------------------------------
INSERT INTO dishes (name, category, price, description, is_available) VALUES
  ('Beef Seekh Kebab',      'Kebabs',         650,  'Charcoal-grilled minced beef skewers with green chilli and herbs (4 pcs).', TRUE),
  ('Chicken Reshmi Kebab',  'Kebabs',         590,  'Soft, creamy chicken kebabs grilled slow over coals (4 pcs).',              TRUE),
  ('Gola Kebab',            'Kebabs',         620,  'Melt-in-mouth smoked beef gola, served with onion rings.',                  FALSE),
  ('Chicken Malai Boti',    'Tikka & Boti',   780,  'Boneless chicken in cream and cheese marinade, grilled till golden.',       TRUE),
  ('Chicken Tikka (Leg)',   'Tikka & Boti',   450,  'Classic spicy red tikka, roasted on open flame.',                           TRUE),
  ('Mutton Boti',           'Tikka & Boti',   1150, 'Tender mutton cubes in yogurt and spice marinade.',                         TRUE),
  ('Angaar Family Platter', 'BBQ Platters',   3200, 'Seekh, malai boti, tikka and reshmi kebab with 4 naans (serves 4).',        TRUE),
  ('Mixed Grill for Two',   'BBQ Platters',   1750, 'Seekh kebab, chicken tikka and malai boti with fries and raita.',           TRUE),
  ('Garlic Naan',           'Sides & Drinks', 120,  'Tandoori naan brushed with garlic butter.',                                 TRUE),
  ('Mint Raita',            'Sides & Drinks', 100,  'Cool yogurt with fresh mint and cumin.',                                    TRUE),
  ('Mint Margarita',        'Sides & Drinks', 280,  'Fresh mint and lemon slush.',                                               TRUE);
