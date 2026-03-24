<?php
/**
 * Admin Dashboard Endpoint
 * GET /backend/admin_dashboard.php
 */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, 'Method not allowed', null, 405);
}

// Check authentication and admin role
if (!isset($_SESSION['user_id'])) {
    sendResponse(false, 'Not authenticated', null, 401);
}

if ($_SESSION['user_role'] !== 'admin') {
    sendResponse(false, 'Unauthorized - Admin access required', null, 403);
}

try {
    $pdo = getDBConnection();
    
    // Total users
    $userStmt = $pdo->prepare('SELECT COUNT(*) as total FROM users WHERE role = "user"');
    $userStmt->execute();
    $totalUsers = $userStmt->fetch()['total'];
    
    // Total admins
    $adminStmt = $pdo->prepare('SELECT COUNT(*) as total FROM users WHERE role = "admin"');
    $adminStmt->execute();
    $totalAdmins = $adminStmt->fetch()['total'];
    
    // Total moods across all users
    $moodCountStmt = $pdo->prepare('SELECT COUNT(*) as total FROM moods');
    $moodCountStmt->execute();
    $totalMoods = $moodCountStmt->fetch()['total'];
    
    // Total breathing sessions
    $breathCountStmt = $pdo->prepare('SELECT COUNT(*) as total FROM breathing_logs');
    $breathCountStmt->execute();
    $totalBreathing = $breathCountStmt->fetch()['total'];
    
    // All users list
    $usersListStmt = $pdo->prepare('
        SELECT 
            u.id, u.name, u.email, u.role, u.created_at,
            COUNT(m.id) as mood_count,
            COUNT(b.id) as breathing_count
        FROM users u
        LEFT JOIN moods m ON u.id = m.user_id
        LEFT JOIN breathing_logs b ON u.id = b.user_id
        GROUP BY u.id
        ORDER BY u.created_at DESC
    ');
    $usersListStmt->execute();
    $usersList = $usersListStmt->fetchAll();
    
    // Platform statistics
    $avgMoodStmt = $pdo->prepare('SELECT AVG(mood) as average FROM moods');
    $avgMoodStmt->execute();
    $averageMood = $avgMoodStmt->fetch()['average'];
    
    $dashboard = [
        'summary' => [
            'total_users' => $totalUsers,
            'total_admins' => $totalAdmins,
            'total_moods' => $totalMoods,
            'total_breathing' => $totalBreathing,
            'platform_average_mood' => round($averageMood, 2)
        ],
        'users' => $usersList
    ];
    
    sendResponse(true, 'Admin dashboard data retrieved', $dashboard);
    
} catch (PDOException $e) {
    error_log('Admin Dashboard Error: ' . $e->getMessage());
    sendResponse(false, 'Failed to retrieve admin data', null, 500);
}
?>
