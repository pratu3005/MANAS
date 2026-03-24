<?php
/**
 * Get Mood History Endpoint
 * GET /backend/get_mood.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, 'Method not allowed', null, 405);
}

// Check authentication
if (!isset($_SESSION['user_id'])) {
    sendResponse(false, 'Not authenticated', null, 401);
}

$userId = $_SESSION['user_id'];
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
$offset = isset($_GET['offset']) ? intval($_GET['offset']) : 0;

try {
    $pdo = getDBConnection();
    
    // Get mood entries
    $stmt = $pdo->prepare('
        SELECT id, mood, mood_text, notes, created_at 
        FROM moods 
        WHERE user_id = ? 
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
    ');
    
    $stmt->execute([$userId, $limit, $offset]);
    $moods = $stmt->fetchAll();
    
    // Get count
    $countStmt = $pdo->prepare('SELECT COUNT(*) as total FROM moods WHERE user_id = ?');
    $countStmt->execute([$userId]);
    $count = $countStmt->fetch()['total'];
    
    // Calculate statistics
    $avgStmt = $pdo->prepare('SELECT AVG(mood) as average FROM moods WHERE user_id = ?');
    $avgStmt->execute([$userId]);
    $average = $avgStmt->fetch()['average'];
    
    sendResponse(true, 'Mood history retrieved', [
        'moods' => $moods,
        'total' => $count,
        'average_mood' => round($average, 2),
        'limit' => $limit,
        'offset' => $offset
    ]);
    
} catch (PDOException $e) {
    error_log('Get Mood Error: ' . $e->getMessage());
    sendResponse(false, 'Failed to retrieve moods', null, 500);
}
?>
