# 🌿 MANAS – Mental Health Awareness and Support System

> A Zen-inspired web application for emotional tracking, mental wellness, and AI-powered insights.

## 📌 Overview

**MANAS** is a web-based mental health application designed to help users track their emotional well-being, practice mindfulness, and gain insights into their mental health.

The platform provides a safe and minimal interface for:

* Mood tracking 🧠
* Emotional journaling ✍️
* Breathing exercises 🌬️
* AI-based insights 🤖
* Mental health resources 📞

---

## 🎯 Features

### 👤 User Module

* User Registration & Login (Secure Authentication)
* Daily Mood Tracking
* Stress Level Monitoring
* Personal Journal Entries
* Mood History & Insights

### 🧘 Wellness Tools

* Box Breathing Tool (4-4-4-4 technique)
* Relaxation guidance

### 📊 Insights & Analytics

* Mood trends
* Emotional pattern tracking
* Weekly analysis (future-ready AI integration)

### 🤖 AI Buddy (Future Ready)

* Chat-based emotional support
* AI-generated insights (Gemini integration planned)

### 🛠️ Admin Module

* View all users
* Monitor mood logs
* Manage system data

### 📞 Resource Module

* Mental health helplines
* Support organizations

---

## 🏗️ Tech Stack

### Frontend

* HTML5
* CSS3 (Soft UI + Glassmorphism)
* JavaScript

### Backend

* PHP

### Database

* MySQL

### Server

* XAMPP / Apache

## 🗂️ Project Structure

```
MANAS/
│
├── index.html
├── styles.css
├── script.js
├── terms.html
│
├── backend/
│   ├── config.php
│   ├── login.php
│   ├── register.php
│   ├── save_mood.php
│   ├── admin_dashboard.php
│
├── database/
│   └── schema.sql
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone https://github.com/your-username/manas.git
cd manas
```

### 2. Setup XAMPP

* Start Apache & MySQL

### 3. Import Database

* Open phpMyAdmin
* Create database: `manas_db`
* Import `schema.sql`

### 4. Configure Database

Edit `config.php`:

```php
$conn = mysqli_connect("localhost", "root", "", "manas_db");
```

### 5. Run Project

* Place project in `htdocs`
* Open:

```
http://localhost/manas
```

---

## 🔐 Security Features

* Password hashing (`password_hash`)
* Session-based authentication
* SQL injection prevention (prepared statements)

---

## 🚀 Future Enhancements

* Gemini AI Integration 🤖
* Mobile App 📱
* Real-time analytics 📊
* Therapist connection 👩‍⚕️
* Cloud deployment ☁️

---

## 🧪 Testing

* Unit Testing
* Integration Testing
* User Acceptance Testing

---

## 📚 References

* https://www.php.net
* https://www.mysql.com
* https://www.w3schools.com

---

## 🙌 Contribution

Contributions are welcome! Feel free to fork the repo and submit pull requests.

---

## 📄 License

This project is developed for educational purposes (Final Year Project).

---

## 💡 Author

Pratiksha Ghosh
BSc IT – Final Year
University of Mumbai

---

⭐ If you like this project, give it a star!
