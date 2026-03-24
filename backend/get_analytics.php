<?php
/**
 * Analytics Endpoint
 * GET /backend/get_analytics.php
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

try {
    $pdo = getDBConnection();
    
    // Total mood entries
    $moodStmt = $pdo->prepare('SELECT COUNT(*) as total FROM moods WHERE user_id = ?');
    $moodStmt->execute([$userId]);
    $totalMoods = $moodStmt->fetch()['total'];
    
    // Mood frequency
    $freqStmt = $pdo->prepare('
        SELECT mood, COUNT(*) as count 
        FROM moods 
        WHERE user_id = ? 
        GROUP BY mood 
        ORDER BY mood
    ');
    $freqStmt->execute([$userId]);
    $moodFrequency = $freqStmt->fetchAll();
    
    // Total breathing sessions
    $breathStmt = $pdo->prepare('SELECT COUNT(*) as total FROM breathing_logs WHERE user_id = ?');
    $breathStmt->execute([$userId]);
    $totalBreathing = $breathStmt->fetch()['total'];
    
    // Average mood
    $avgStmt = $pdo->prepare('SELECT AVG(mood) as average FROM moods WHERE user_id = ?');
    $avgStmt->execute([$userId]);
    $averageMood = $avgStmt->fetch()['average'];
    
    // This week's entries
    $weekStmt = $pdo->prepare('
        SELECT COUNT(*) as total 
        FROM moods 
        WHERE user_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
    ');
    $weekStmt->execute([$userId]);
    $weekTotal = $weekStmt->fetch()['total'];
    
    $analytics = [
        'total_moods' => $totalMoods,
        'total_breathing' => $totalBreathing,
        'average_mood' => round($averageMood, 2),
        'week_entries' => $weekTotal,
        'mood_distribution' => []
    ];
    
    // Build distribution
    $moodLabels = ['😢 (1)', '😕 (2)', '😐 (3)', '🙂 (4)', '😄 (5)'];
    foreach ($moodFrequency as $freq) {
        $analytics['mood_distribution'][] = [
            'mood' => $freq['mood'],
            'label' => $moodLabels[$freq['mood'] - 1],
            'count' => $freq['count'],
            'percentage' => $totalMoods > 0 ? round(($freq['count'] / $totalMoods) * 100, 2) : 0
        ];
    }
    
    sendResponse(true, 'Analytics retrieved', $analytics);
    
} catch (PDOException $e) {
    error_log('Analytics Error: ' . $e->getMessage());
    sendResponse(false, 'Failed to retrieve analytics', null, 500);
}
?>
