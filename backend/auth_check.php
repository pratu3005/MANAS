<?php
/**
 * Authentication Check Endpoint
 * GET /backend/auth_check.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, 'Method not allowed', null, 405);
}

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    sendResponse(false, 'Not authenticated', null, 401);
}

sendResponse(true, 'User authenticated', [
    'user_id' => $_SESSION['user_id'],
    'user_name' => $_SESSION['user_name'],
    'user_email' => $_SESSION['user_email'],
    'user_role' => $_SESSION['user_role']
]);
?>
