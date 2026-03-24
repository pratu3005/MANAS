# Manas Backend Integration Guide

## Overview
This integration connects your existing Manas frontend with a PHP/MySQL backend while keeping the frontend completely untouched.

## Project Structure

```
/Dumb - Copy/
├── frontend files (index.html, script.js, styles.css, terms.html)
├── backend/
│   ├── config.php           # Database config & connection
│   ├── login.php            # User login endpoint
│   ├── register.php         # User registration endpoint
│   ├── logout.php           # User logout endpoint
│   ├── auth_check.php       # Check authentication status
│   ├── save_mood.php        # Save mood entry
│   ├── get_mood.php         # Get mood history
│   ├── save_breathing.php   # Save breathing session
│   ├── get_analytics.php    # Get analytics data
│   └── admin_dashboard.php  # Admin statistics
└── database/
    └── schema.sql           # MySQL database schema
```

## Setup Instructions

### 1. Create Database

Open phpMyAdmin or MySQL CLI and run:

```sql
-- Copy entire contents of database/schema.sql
```

Or via command line:
```bash
mysql -u root -p < database/schema.sql
```

### 2. Update Database Credentials

Edit `backend/config.php`:

```php
define('DB_HOST', 'localhost');          // Your host
define('DB_NAME', 'manas_db');           // Your database name
define('DB_USER', 'root');               // Your MySQL user
define('DB_PASS', '');                   // Your MySQL password
define('DB_PORT', '3306');               // Your MySQL port
```

### 3. Generate Admin Password Hash (Optional)

If you want to set a custom admin password, generate bcrypt hash:

**Using PHP:**
```php
echo password_hash('your_password', PASSWORD_BCRYPT);
```

**Using online tool:** https://bcrypt-generator.com

Then update `database/schema.sql` INSERT statement with your hash.

### 4. Test Backend

Open your browser and navigate to:
```
http://localhost/path-to-project/backend/auth_check.php
```

You should see:
```json
{
  "success": false,
  "message": "Not authenticated"
}
```

This means the backend is working correctly.

## Frontend Integration

### Connecting Login Form

Replace the existing `loginForm` submit handler in your `script.js`:

```javascript
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        fetch('./backend/login.php', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                currentUser = { 
                    email: data.data.email, 
                    name: data.data.name,
                    role: data.data.role 
                };
                loginSuccess();
            } else {
                alert(data.message);
            }
        })
        .catch(err => alert('Login failed: ' + err.message));
    });
}
```

### Connecting Signup Form

```javascript
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('fullname').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value.trim();
        
        if (!name || !email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        fetch('./backend/register.php', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert('Account created! Logging in...');
                currentUser = { 
                    email: data.data.email, 
                    name: data.data.name,
                    role: 'user'
                };
                loginSuccess();
            } else {
                alert(data.message);
            }
        })
        .catch(err => alert('Registration failed: ' + err.message));
    });
}
```

### Connecting Mood Save

In your `saveMood()` function:

```javascript
function saveMood() {
    if (currentMoodValue === 0) {
        alert('Please select a mood');
        return;
    }
    
    const notes = document.getElementById('moodNotes').value;
    
    fetch('./backend/save_mood.php', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            mood: currentMoodValue,
            notes: notes
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('Mood entry saved!');
            document.getElementById('moodNotes').value = '';
            document.querySelectorAll('.mood-option').forEach(opt => 
                opt.classList.remove('selected')
            );
            currentMoodValue = 0;
            loadMoodHistory();
        } else {
            alert(data.message);
        }
    })
    .catch(err => alert('Failed to save mood: ' + err.message));
}
```

### Connecting Breathing Log

```javascript
function completeExercise() {
    // ... existing code ...
    
    fetch('./backend/save_breathing.php', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            rounds: totalRounds,
            duration: 0 // Add duration calculation if needed
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert(`Great job! Completed ${totalRounds} rounds.`);
        }
    })
    .catch(err => console.log('Breathing log save error:', err));
    
    // ... rest of existing code ...
}
```

### Connecting Logout

```javascript
function logout() {
    fetch('./backend/logout.php', {
        method: 'POST',
        credentials: 'include'
    })
    .then(res => res.json())
    .then(data => {
        sessionStorage.removeItem('adminUser');
        const loginPage = document.getElementById('loginPage');
        const dashboard = document.getElementById('dashboard');
        
        if (loginPage) loginPage.classList.add('active');
        if (dashboard) dashboard.classList.remove('active');
        
        updateFooterVisibility();
    });
}
```

### Connecting Admin Dashboard

For admin users, fetch from admin endpoint:

```javascript
function loadAdminDashboard() {
    fetch('./backend/admin_dashboard.php', {
        method: 'GET',
        credentials: 'include'
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            // Display stats
            document.getElementById('totalUsers').textContent = 
                data.data.summary.total_users;
            document.getElementById('totalMoodEntriesAdmin').textContent = 
                data.data.summary.total_moods;
            // ... populate other stats ...
        }
    });
}
```

## API Endpoints

### Authentication

**POST /backend/register.php**
```json
Request:
{ "name": "John", "email": "john@example.com", "password": "pass123" }

Response:
{
  "success": true,
  "message": "Registration successful",
  "data": { "user_id": 1, "name": "John", "email": "john@example.com" }
}
```

**POST /backend/login.php**
```json
Request:
{ "email": "john@example.com", "password": "pass123" }

Response:
{
  "success": true,
  "message": "Login successful",
  "data": { "user_id": 1, "name": "John", "role": "user" }
}
```

**POST /backend/logout.php**
```json
Response:
{ "success": true, "message": "Logout successful" }
```

**GET /backend/auth_check.php**
```json
Response:
{
  "success": true,
  "message": "User authenticated",
  "data": { "user_id": 1, "user_name": "John", "user_email": "john@example.com" }
}
```

### Mood Data

**POST /backend/save_mood.php**
```json
Request:
{ "mood": 4, "notes": "Feeling great today!" }

Response:
{
  "success": true,
  "data": {
    "mood_id": 5,
    "mood": 4,
    "mood_text": "🙂",
    "created_at": "2026-02-27 10:30:00"
  }
}
```

**GET /backend/get_mood.php?limit=10&offset=0**
```json
Response:
{
  "success": true,
  "data": {
    "moods": [...],
    "total": 15,
    "average_mood": 3.75
  }
}
```

### Breathing Data

**POST /backend/save_breathing.php**
```json
Request:
{ "rounds": 5, "duration": 300 }

Response:
{
  "success": true,
  "data": {
    "log_id": 1,
    "rounds": 5,
    "duration": 300
  }
}
```

### Analytics

**GET /backend/get_analytics.php**
```json
Response:
{
  "success": true,
  "data": {
    "total_moods": 45,
    "total_breathing": 12,
    "average_mood": 3.6,
    "mood_distribution": [...]
  }
}
```

### Admin

**GET /backend/admin_dashboard.php** (Admin only)
```json
Response:
{
  "success": true,
  "data": {
    "summary": {
      "total_users": 25,
      "total_admins": 1,
      "total_moods": 456
    },
    "users": [...]
  }
}
```

## Security Features

✅ **Password Hashing:** Uses bcrypt with cost 12
✅ **SQL Injection Prevention:** Prepared statements with PDO
✅ **Session Management:** Automatic timeout after 1 hour
✅ **Role-Based Access Control:** Admin-only endpoints
✅ **CSRF Token Support:** Built into config.php
✅ **Input Validation:** All inputs validated
✅ **Error Handling:** Secure error responses

## Troubleshooting

**404 on backend files:**
- Ensure files are in `backend/` folder
- Check Apache/Nginx can access the folder
- Verify file permissions (chmod 755)

**Database connection error:**
- Check MySQL is running
- Verify credentials in `config.php`
- Ensure database exists
- Check database user has proper permissions

**Session not persisting:**
- Verify session storage path is writable
- Check `session.save_path` in php.ini
- Ensure `credentials: 'include'` in all fetch calls

**CORS issues:**
- Update CORS headers in `config.php` if needed
- Add your frontend domain if hosting on different server

## Next Steps

1. ✅ Set up database using schema.sql
2. ✅ Update credentials in config.php
3. ✅ Test backend endpoints
4. ✅ Integrate API calls into frontend
5. ✅ Test login/signup flow
6. ✅ Test mood/breathing saving
7. ✅ Deploy to production

## Support

For detailed API documentation, refer to each PHP file's comments.

---

**Last Updated:** February 2026
**Version:** 1.0
**Database:** MySQL 5.7+
**PHP:** 7.4+
