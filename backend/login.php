<?php
/**
 * User Login Endpoint
 * POST /backend/login.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Method not allowed', null, 405);
}

$input = json_decode(file_get_contents('php://input'), true);

// Validate input
if (empty($input['email']) || empty($input['password'])) {
    sendResponse(false, 'Email and password required', null, 400);
}

$email = trim($input['email']);
$password = $input['password'];

try {
    $pdo = getDBConnection();
    
    // Fetch user by email
    $stmt = $pdo->prepare('SELECT id, name, email, password, role FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user || !password_verify($password, $user['password'])) {
        // Prevent timing attacks - always take same time
        password_verify($password, password_hash('dummy', PASSWORD_BCRYPT));
        sendResponse(false, 'Invalid email or password', null, 401);
    }
    
    // Create session
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name'] = $user['name'];
    $_SESSION['user_role'] = $user['role'];
    $_SESSION['login_time'] = time();
    
    sendResponse(true, 'Login successful', [
        'user_id' => $user['id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'role' => $user['role']
    ]);
    
} catch (PDOException $e) {
    error_log('Login Error: ' . $e->getMessage());
    sendResponse(false, 'Login failed', null, 500);
}
?>
