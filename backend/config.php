<?php
/**
 * Database Configuration & Connection Handler
 * Secure PDO connection with error handling
 */

// Database credentials
define('DB_HOST', 'localhost');
define('DB_NAME', 'manas_db');
define('DB_USER', 'root');           // Change to your MySQL user
define('DB_PASS', '');              // Change to your MySQL password
define('DB_PORT', '3306');

// Session configuration
define('SESSION_TIMEOUT', 3600);     // 1 hour
define('SESSION_NAME', 'manas_session');

// Security headers
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Start session
if (session_status() === PHP_SESSION_NONE) {
    session_name(SESSION_NAME);
    session_start();
    
    // Session timeout check
    if (isset($_SESSION['last_activity'])) {
        if (time() - $_SESSION['last_activity'] > SESSION_TIMEOUT) {
            session_destroy();
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Session expired']);
            exit();
        }
    }
    $_SESSION['last_activity'] = time();
}

// Database connection function
function getDBConnection() {
    try {
        $dsn = 'mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        
        $pdo = new PDO(
            $dsn,
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
        
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database connection failed']);
        error_log('Database Error: ' . $e->getMessage());
        exit();
    }
}

// Response helper function
function sendResponse($success, $message = '', $data = null, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data
    ]);
    exit();
}

// Validation helper
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// CSRF Token generation and validation
function generateCSRFToken() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function validateCSRFToken($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}
?>
