-- =====================================================
-- MANAS Mental Health Tracker - Database Schema
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS manas_db;
USE manas_db;

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- MOODS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS moods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    mood INT NOT NULL CHECK (mood >= 1 AND mood <= 5),
    mood_text VARCHAR(10),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at),
    INDEX idx_user_date (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- BREATHING LOGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS breathing_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    rounds INT NOT NULL,
    duration INT DEFAULT 0,
    exercise_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at),
    INDEX idx_user_date (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- ADMIN LOG TABLE (optional, for audit trail)
-- =====================================================
CREATE TABLE IF NOT EXISTS admin_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT NOT NULL,
    action VARCHAR(255),
    target_user_id INT,
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (target_user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_admin_id (admin_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- INSERT DEFAULT ADMIN USER (optional)
-- Email: admin@manas.com
-- Password: admin123 (hashed with bcrypt)
-- =====================================================
INSERT INTO users (name, email, password, role, created_at)
VALUES (
    'Admin User',
    'admin@manas.com',
    '$2y$12$abcdefghijklmnopqrstuvwxyzABC.DEFGHIJKLMNOPQRSTUVdefgh', -- Replace with actual bcrypt hash
    'admin',
    NOW()
)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    role = VALUES(role),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- VIEWS (Optional, for reporting)
-- =====================================================

-- User Statistics View
CREATE OR REPLACE VIEW user_statistics AS
SELECT 
    u.id,
    u.name,
    u.email,
    COUNT(m.id) as total_moods,
    ROUND(AVG(m.mood), 2) as average_mood,
    COUNT(b.id) as total_exercises,
    MAX(m.created_at) as last_mood_entry,
    u.created_at
FROM users u
LEFT JOIN moods m ON u.id = m.user_id
LEFT JOIN breathing_logs b ON u.id = b.user_id
WHERE u.role = 'user'
GROUP BY u.id;

-- Platform Statistics View
CREATE OR REPLACE VIEW platform_statistics AS
SELECT 
    (SELECT COUNT(*) FROM users WHERE role = 'user') as total_users,
    (SELECT COUNT(*) FROM users WHERE role = 'admin') as total_admins,
    (SELECT COUNT(*) FROM moods) as total_moods,
    (SELECT COUNT(*) FROM breathing_logs) as total_breathing_sessions,
    (SELECT ROUND(AVG(mood), 2) FROM moods) as platform_average_mood,
    (SELECT DATE(MAX(created_at)) FROM moods) as last_activity_date;
