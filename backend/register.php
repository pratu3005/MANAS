<?php
/**
 * User Registration Endpoint
 * POST /backend/register.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Method not allowed', null, 405);
}

$input = json_decode(file_get_contents('php://input'), true);

// Validate input
if (empty($input['name']) || empty($input['email']) || empty($input['password'])) {
    sendResponse(false, 'All fields are required', null, 400);
}

$name = trim($input['name']);
$email = trim($input['email']);
$password = $input['password'];

// Validate email format
if (!validateEmail($email)) {
    sendResponse(false, 'Invalid email format', null, 400);
}

// Validate password strength
if (strlen($password) < 4) {
    sendResponse(false, 'Password must be at least 4 characters', null, 400);
}

try {
    $pdo = getDBConnection();
    
    // Check if email already exists
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->execute([$email]);
    
    if ($stmt->rowCount() > 0) {
        sendResponse(false, 'Email already registered', null, 409);
    }
    
    // Hash password securely
    $passwordHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
    
    // Insert new user
    $stmt = $pdo->prepare('
        INSERT INTO users (name, email, password, role, created_at) 
        VALUES (?, ?, ?, ?, NOW())
    ');
    
    $stmt->execute([$name, $email, $passwordHash, 'user']);
    
    $userId = $pdo->lastInsertId();
    
    // Auto-login the user
    $_SESSION['user_id'] = $userId;
    $_SESSION['user_email'] = $email;
    $_SESSION['user_name'] = $name;
    $_SESSION['user_role'] = 'user';
    
    sendResponse(true, 'Registration successful', [
        'user_id' => $userId,
        'name' => $name,
        'email' => $email,
        'role' => 'user'
    ], 201);
    
} catch (PDOException $e) {
    error_log('Registration Error: ' . $e->getMessage());
    sendResponse(false, 'Registration failed', null, 500);
}
?>
