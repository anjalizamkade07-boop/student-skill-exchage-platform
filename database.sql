CREATE DATABASE IF NOT EXISTS student_skill_exchange;
USE student_skill_exchange;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    department VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    skill_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    skill_offered VARCHAR(100) NOT NULL,
    skill_wanted VARCHAR(100) NOT NULL,
    description TEXT,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

INSERT INTO users (full_name, email, password, department)
VALUES 
('Anjali Zamkade', 'anjali@example.com', 'anjali123', 'Computer Science'),
('Rahul Sharma', 'rahul@example.com', 'rahul123', 'Information Technology');

INSERT INTO skills (user_id, skill_offered, skill_wanted, description)
VALUES
(1, 'Web Development (HTML/CSS)', 'Python Programming', 'Can teach frontend basics in exchange for Python.'),
(2, 'Python Programming', 'Web Development (HTML/CSS)', 'Happy to help with Python and data structures.');

SELECT users.full_name, users.department, skills.skill_offered, skills.skill_wanted
FROM users
JOIN skills ON users.user_id = skills.user_id;