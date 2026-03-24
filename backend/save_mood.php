<?php
/**
 * Save Mood Entry Endpoint
 * POST /backend/save_mood.php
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
if (empty($input['mood']) || !is_numeric($input['mood'])) {
    sendResponse(false, 'Valid mood value required (1-5)', null, 400);
}

$mood = intval($input['mood']);
$notes = isset($input['notes']) ? trim($input['notes']) : '';
$userId = $_SESSION['user_id'];

// Validate mood range
if ($mood < 1 || $mood > 5) {
    sendResponse(false, 'Mood must be between 1 and 5', null, 400);
}

try {
    $pdo = getDBConnection();
    
    $stmt = $pdo->prepare('
        INSERT INTO moods (user_id, mood, mood_text, notes, created_at) 
        VALUES (?, ?, ?, ?, NOW())
    ');
    
    $moodTexts = ['😢', '😕', '😐', '🙂', '😄'];
    $moodText = $moodTexts[$mood - 1];
    
    $stmt->execute([$userId, $mood, $moodText, $notes]);
    
    $moodId = $pdo->lastInsertId();
    
    sendResponse(true, 'Mood entry saved', [
        'mood_id' => $moodId,
        'mood' => $mood,
        'mood_text' => $moodText,
        'notes' => $notes,
        'created_at' => date('Y-m-d H:i:s')
    ], 201);
    
} catch (PDOException $e) {
    error_log('Save Mood Error: ' . $e->getMessage());
    sendResponse(false, 'Failed to save mood', null, 500);
}
?>
