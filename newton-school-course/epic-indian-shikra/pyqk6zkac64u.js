-- Clean up if already created
DROP TABLE IF EXISTS college_orders CASCADE;
DROP TABLE IF EXISTS college_employees CASCADE;
DROP TABLE IF EXISTS college_departments CASCADE;

-- 1. Create and seed Departments
CREATE TABLE college_departments (
    dept_id INT PRIMARY KEY,
    department VARCHAR(50) NOT NULL
);

INSERT INTO college_departments (dept_id, department) VALUES
(1, 'IT'),
(2, 'HR'),
(3, 'Sales'),
(4, 'Marketing');

-- 2. Create and seed Employees
CREATE TABLE college_employees (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    department VARCHAR(50),
    salary NUMERIC(10, 2),
    hire_date DATE
);

INSERT INTO college_employees (emp_id, name, department, salary, hire_date) VALUES
(1, 'Aman',  'IT',    50000, '2023-01-15'),
(2, 'Rahul', 'HR',    35000, '2022-05-10'),
(3, 'Priya', 'IT',    65000, '2021-08-20'),
(4, 'Neha',  'Sales', 40000, '2023-03-12'),
(5, 'Karan', 'HR',    45000, '2022-11-01'),
(6, 'Arjun', 'IT',    50000, '2024-01-10');

-- 3. Create and seed Orders
CREATE TABLE college_orders (
    order_id INT PRIMARY KEY,
    customer VARCHAR(50) NOT NULL,
    amount NUMERIC(10, 2),
    order_date DATE
);

INSERT INTO college_orders (order_id, customer, amount, order_date) VALUES
(101, 'Aman',  5000, '2024-01-10'),
(102, 'Rahul', 3000, '2024-02-15'),
(103, 'Aman',  7000, '2024-03-20'),
(104, 'Priya', 2000, '2024-03-25'),
(105, 'Rahul', 4000, '2024-04-10');
Select 
name,salary,
CASE
    WHEN salary >= 50000 Then 'High Salary'
ELSE 'Low Salary'
END as "category-salary"
from college_employees;