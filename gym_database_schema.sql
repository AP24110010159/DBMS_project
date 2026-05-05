-- ==========================================================
-- DATABASE: GYM MEMBERSHIP MANAGEMENT SYSTEM
-- AUTHOR: DBMS PROJECT TEAM
-- DESCRIPTION: COMPLETE SCHEMA FOR GYM OPERATIONS
-- ==========================================================

-- 1. DATABASE INITIALIZATION
CREATE DATABASE IF NOT EXISTS gym_membership_system;
USE gym_membership_system;

-- ==========================================================
-- 2. TABLE STRUCTURES
-- ==========================================================

-- TABLE: MEMBERS (Core Member Data)
CREATE TABLE members (
    member_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    date_of_birth DATE NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    address VARCHAR(255),
    join_date DATE NOT NULL,
    status ENUM('Active', 'Inactive', 'Expired') DEFAULT 'Active'
);

-- TABLE: TRAINERS (Professional Staff)
CREATE TABLE trainers (
    trainer_id INT PRIMARY KEY AUTO_INCREMENT,
    trainer_name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    salary DECIMAL(10,2) NOT NULL
);

-- TABLE: MEMBERSHIP PLANS (Subscription Tiers)
CREATE TABLE membership_plans (
    plan_id INT PRIMARY KEY AUTO_INCREMENT,
    plan_name VARCHAR(50) NOT NULL,
    duration_months INT NOT NULL,
    fee DECIMAL(10,2) NOT NULL
);

-- TABLE: SUBSCRIPTIONS (Member-Plan Link)
CREATE TABLE subscriptions (
    subscription_id INT PRIMARY KEY AUTO_INCREMENT,
    member_id INT NOT NULL,
    plan_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    renewal_status ENUM('Active', 'Renewed', 'Expired') DEFAULT 'Active',
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES membership_plans(plan_id)
);

-- TABLE: PAYMENTS (Financial Logs)
CREATE TABLE payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    member_id INT NOT NULL,
    subscription_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_method ENUM('Cash', 'Card', 'UPI', 'NetBanking') NOT NULL,
    payment_status ENUM('Paid', 'Pending') DEFAULT 'Paid',
    FOREIGN KEY (member_id) REFERENCES members(member_id),
    FOREIGN KEY (subscription_id) REFERENCES subscriptions(subscription_id)
);

-- TABLE: ATTENDANCE (Daily Logs)
CREATE TABLE attendance (
    attendance_id INT PRIMARY KEY AUTO_INCREMENT,
    member_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    check_in TIME,
    check_out TIME,
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE
);

-- TABLE: MEMBER_TRAINER (Many-to-Many Assignment)
CREATE TABLE member_trainer (
    member_id INT NOT NULL,
    trainer_id INT NOT NULL,
    assigned_date DATE NOT NULL,
    PRIMARY KEY (member_id, trainer_id),
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE,
    FOREIGN KEY (trainer_id) REFERENCES trainers(trainer_id) ON DELETE CASCADE
);

-- ==========================================================
-- 3. DATA INSERTION (Sample Records)
-- ==========================================================

-- INSERTING MEMBERS
INSERT INTO members (full_name, gender, date_of_birth, phone, email, address, join_date, status) VALUES
('Ram Charan', 'Male', '2004-06-14', '9876543210', 'ramcharan@gmail.com', 'Hyderabad', '2026-01-05', 'Active'),
('Sai Teja', 'Male', '2003-11-20', '9876543211', 'saiteja@gmail.com', 'Vijayawada', '2026-01-10', 'Active'),
('Priya Reddy', 'Female', '2002-08-25', '9876543212', 'priya@gmail.com', 'Guntur', '2026-01-15', 'Active'),
('Kiran Kumar', 'Male', '2001-12-12', '9876543213', 'kiran@gmail.com', 'Warangal', '2026-02-01', 'Expired'),
('Anjali Sharma', 'Female', '2000-09-09', '9876543214', 'anjali@gmail.com', 'Nellore', '2026-02-10', 'Active'),
('Rahul Verma', 'Male', '1999-04-18', '9876543215', 'rahul@gmail.com', 'Visakhapatnam', '2026-02-15', 'Inactive'),
('Sneha Patil', 'Female', '2003-05-22', '9876543216', 'sneha@gmail.com', 'Tirupati', '2026-03-01', 'Active'),
('Arjun Rao', 'Male', '2002-01-30', '9876543217', 'arjun@gmail.com', 'Kurnool', '2026-03-05', 'Active'),
('Meena Das', 'Female', '2004-07-17', '9876543218', 'meena@gmail.com', 'Karimnagar', '2026-03-12', 'Expired'),
('Vikas Singh', 'Male', '2001-03-14', '9876543219', 'vikas@gmail.com', 'Rajahmundry', '2026-03-20', 'Active');

-- INSERTING TRAINERS
INSERT INTO trainers (trainer_name, specialization, phone, email, salary) VALUES
('Ravi Kumar', 'Weight Training', '9123456701', 'ravi@gym.com', 25000.00),
('Sneha Rani', 'Yoga', '9123456702', 'sneha@gym.com', 22000.00),
('Arjun Dev', 'Cardio', '9123456703', 'arjun@gym.com', 24000.00),
('Pooja Mehta', 'Zumba', '9123456704', 'pooja@gym.com', 21000.00),
('Vivek Anand', 'CrossFit', '9123456705', 'vivek@gym.com', 26000.00);

-- INSERTING PLANS
INSERT INTO membership_plans (plan_name, duration_months, fee) VALUES
('Monthly Plan', 1, 1000.00),
('Quarterly Plan', 3, 2700.00),
('Half-Yearly Plan', 6, 5000.00),
('Yearly Plan', 12, 9000.00);

-- INSERTING SUBSCRIPTIONS
INSERT INTO subscriptions (member_id, plan_id, start_date, end_date, renewal_status) VALUES
(1, 1, '2026-01-05', '2026-02-04', 'Expired'),
(2, 2, '2026-01-10', '2026-04-09', 'Active'),
(3, 3, '2026-01-15', '2026-07-14', 'Active'),
(4, 1, '2026-02-01', '2026-03-03', 'Expired'),
(5, 4, '2026-02-10', '2027-02-09', 'Active'),
(6, 2, '2026-02-15', '2026-05-14', 'Active'),
(7, 1, '2026-03-01', '2026-03-31', 'Expired'),
(8, 3, '2026-03-05', '2026-09-04', 'Active'),
(9, 1, '2026-03-12', '2026-04-11', 'Expired'),
(10, 4, '2026-03-20', '2027-03-19', 'Active');

-- INSERTING PAYMENTS
INSERT INTO payments (member_id, subscription_id, amount, payment_date, payment_method, payment_status) VALUES
(1, 1, 1000.00, '2026-01-05', 'UPI', 'Paid'),
(2, 2, 2700.00, '2026-01-10', 'Cash', 'Paid'),
(3, 3, 5000.00, '2026-01-15', 'Card', 'Paid'),
(4, 4, 1000.00, '2026-02-01', 'UPI', 'Paid'),
(5, 5, 9000.00, '2026-02-10', 'NetBanking', 'Paid'),
(6, 6, 2700.00, '2026-02-15', 'Cash', 'Paid'),
(7, 7, 1000.00, '2026-03-01', 'UPI', 'Paid'),
(8, 8, 5000.00, '2026-03-05', 'Card', 'Paid'),
(9, 9, 1000.00, '2026-03-12', 'UPI', 'Paid'),
(10, 10, 9000.00, '2026-03-20', 'NetBanking', 'Paid');

-- ==========================================================
-- 4. VIEWS (Reports)
-- ==========================================================

-- VIEW: ACTIVE MEMBERSHIPS
CREATE OR REPLACE VIEW active_memberships AS
SELECT 
    m.member_id,
    m.full_name,
    mp.plan_name,
    s.start_date,
    s.end_date
FROM members m
JOIN subscriptions s ON m.member_id = s.member_id
JOIN membership_plans mp ON s.plan_id = mp.plan_id
WHERE s.end_date >= CURDATE();

-- ==========================================================
-- 5. STORED OBJECTS (Procedures, Functions, Triggers)
-- ==========================================================

-- FUNCTION: GET MEMBER AGE
DELIMITER $$
CREATE FUNCTION get_member_age(dob DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, dob, CURDATE());
END $$
DELIMITER ;

-- PROCEDURE: RENEW MEMBERSHIP
DELIMITER $$
CREATE PROCEDURE renew_membership (
    IN p_member_id INT,
    IN p_plan_id INT,
    IN p_start_date DATE,
    IN p_payment_method VARCHAR(20)
)
BEGIN
    DECLARE v_duration INT;
    DECLARE v_fee DECIMAL(10,2);
    DECLARE v_end_date DATE;
    DECLARE v_sub_id INT;

    SELECT duration_months, fee INTO v_duration, v_fee FROM membership_plans WHERE plan_id = p_plan_id;
    SET v_end_date = DATE_ADD(p_start_date, INTERVAL v_duration MONTH);

    INSERT INTO subscriptions (member_id, plan_id, start_date, end_date, renewal_status)
    VALUES (p_member_id, p_plan_id, p_start_date, v_end_date, 'Renewed');

    SET v_sub_id = LAST_INSERT_ID();

    INSERT INTO payments (member_id, subscription_id, amount, payment_date, payment_method)
    VALUES (p_member_id, v_sub_id, v_fee, CURDATE(), p_payment_method);

    UPDATE members SET status = 'Active' WHERE member_id = p_member_id;
END $$
DELIMITER ;

-- TRIGGER: AUTOMATIC STATUS UPDATE
DELIMITER $$
CREATE TRIGGER trg_update_status
AFTER INSERT ON subscriptions
FOR EACH ROW
BEGIN
    IF NEW.end_date < CURDATE() THEN
        UPDATE members SET status = 'Expired' WHERE member_id = NEW.member_id;
    ELSE
        UPDATE members SET status = 'Active' WHERE member_id = NEW.member_id;
    END IF;
END $$
DELIMITER ;
