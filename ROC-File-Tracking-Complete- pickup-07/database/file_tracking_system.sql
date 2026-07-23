CREATE DATABASE IF NOT EXISTS file_tracking_system;
USE file_tracking_system;

DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS borrow_requests;
DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(60) NOT NULL UNIQUE,
  password VARCHAR(120) NOT NULL,
  role ENUM('employee','management') NOT NULL DEFAULT 'employee',
  department VARCHAR(120) NOT NULL,
  email VARCHAR(160),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE files (
  id INT AUTO_INCREMENT PRIMARY KEY,
  file_no VARCHAR(60) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  category VARCHAR(100) NOT NULL,
  location VARCHAR(120) NOT NULL,
  status ENUM('available','borrowed','reserved') NOT NULL DEFAULT 'available',
  confidential TINYINT(1) NOT NULL DEFAULT 0,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE borrow_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  file_id INT NOT NULL,
  employee_id INT NOT NULL,
  priority ENUM('Low','Normal','Urgent') NOT NULL DEFAULT 'Normal',
  purpose TEXT NOT NULL,
  needed_until DATE,
  status ENUM('pending','approved','rejected','issued','returned','cancelled') NOT NULL DEFAULT 'pending',
  pickup_person_name VARCHAR(120),
  pickup_person_nic VARCHAR(50),
  pickup_person_phone VARCHAR(50),
  pickup_person_department VARCHAR(120),
  pickup_note TEXT,
  approved_by INT,
  issued_by INT,
  returned_by INT,
  rejected_reason TEXT,
  return_note TEXT,
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_at DATETIME,
  issued_at DATETIME,
  returned_at DATETIME,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (file_id) REFERENCES files(id),
  FOREIGN KEY (employee_id) REFERENCES users(id),
  FOREIGN KEY (approved_by) REFERENCES users(id),
  FOREIGN KEY (issued_by) REFERENCES users(id),
  FOREIGN KEY (returned_by) REFERENCES users(id)
);

CREATE TABLE audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO users (name, username, password, role, department, email) VALUES
('Kasun Perera','employee','employee123','employee','Operations','kasun@company.lk'),
('Nimali Fernando','nimali','employee123','employee','Finance','nimali@company.lk'),
('Records Manager','management','admin123','management','Records Office','records@company.lk');

INSERT INTO files (file_no, name, category, location, status, confidential, description) VALUES
('HR/2026/001','Employee Personal Files','HR','Rack A-01','available',1,'Staff records and HR forms'),
('FIN/2026/014','Supplier Payment Records','Finance','Rack B-03','available',0,'Invoices, payment vouchers and approvals'),
('LEGAL/2025/007','Contract Agreements','Legal','Cabinet C-02','available',1,'Signed customer and vendor contracts'),
('OPS/2026/022','Operations Maintenance File','Operations','Rack D-04','available',0,'Internal operations maintenance records'),
('ADMIN/2026/009','Office Rent & Utilities','Admin','Rack A-06','available',0,'Lease, utility bills and correspondence');

INSERT INTO audit_logs (user_id, action) VALUES (3, 'Database initialized');
