-- Drop old tables if they exist
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS addresses;

-- Customers Table
CREATE TABLE customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT,
    state TEXT,
    pincode TEXT
);

-- Addresses Table (linked to customer_id)
CREATE TABLE addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    street TEXT NOT NULL,
    city TEXT,
    state TEXT,
    pincode TEXT,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- Insert sample customers
INSERT INTO customers (first_name, last_name, phone, city, state, pincode) VALUES
('John', 'Doe', '9876543210', 'Hyderabad', 'Telangana', '500001'),
('Jane', 'Smith', '9123456789', 'Bangalore', 'Karnataka', '560001'),
('Ravi', 'Kumar', '9988776655', 'Chennai', 'Tamil Nadu', '600001'),
('Asha', 'Reddy', '9090909090', 'Mumbai', 'Maharashtra', '400001');

-- Insert sample addresses
INSERT INTO addresses (customer_id, street, city, state, pincode) VALUES
(1, '123 MG Road', 'Hyderabad', 'Telangana', '500001'),
(2, '45 Brigade Road', 'Bangalore', 'Karnataka', '560001'),
(3, '78 Anna Salai', 'Chennai', 'Tamil Nadu', '600001'),
(4, '56 Marine Drive', 'Mumbai', 'Maharashtra', '400001');

-- Example search queries
-- Find customers by city
-- SELECT * FROM customers WHERE city = 'Hyderabad';

-- Find customers by state
-- SELECT * FROM customers WHERE state = 'Telangana';

-- Find customers by pincode
-- SELECT * FROM customers WHERE pincode = '500001';
