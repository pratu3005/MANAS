<?php
/**
 * Save Breathing Session Endpoint
 * POST /backend/save_breathing.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Method not allowed', null, 405);
}

// Check authentication
if (!isset($_SESSION['user_id'])) {
    sendResponse(false, 'Not authenticated', null, 401);
}

$input = json_decode(file_get_contents('php://input'), true);

// Validate input
if (empty($input['rounds']) || !is_numeric($input['rounds'])) {
    sendResponse(false, 'Valid rounds required', null, 400);
}

$rounds = intval($input['rounds']);
$duration = isset($input['duration']) ? intval($input['duration']) : 0;
$userId = $_SESSION['user_id'];

try {
    $pdo = getDBConnection();
    
    $stmt = $pdo->prepare('
        INSERT INTO breathing_logs (user_id, rounds, duration, created_at) 
        VALUES (?, ?, ?, NOW())
    ');
    
    $stmt->execute([$userId, $rounds, $duration]);
    
    $logId = $pdo->lastInsertId();
    
    sendResponse(true, 'Breathing session saved', [
        'log_id' => $logId,
        'rounds' => $rounds,
        'duration' => $duration,
        'created_at' => date('Y-m-d H:i:s')
    ], 201);
    
} catch (PDOException $e) {
    error_log('Save Breathing Error: ' . $e->getMessage());
    sendResponse(false, 'Failed to save breathing session', null, 500);
}
?>
