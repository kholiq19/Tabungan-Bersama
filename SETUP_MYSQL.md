# 🏦 SETUP TABUNGAN BERSAMA WITH MYSQL DATABASE

## 📋 Prerequisites

- Node.js (v14+)
- MySQL Server
- Git (optional)

## 🚀 Quick Start

### 1️⃣ Setup MySQL Database

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p < backend/database.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Create new query
3. Copy-paste isi file `backend/database.sql`
4. Execute

**Option C: Manual**
1. Open MySQL command line
2. Run command:
```sql
CREATE DATABASE tabungan_bersama;
USE tabungan_bersama;

CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  balance DECIMAL(15, 2) DEFAULT 0,
  joinDate DATE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member VARCHAR(100) NOT NULL,
  type ENUM('setoran', 'penarikan') NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  selectedGoal INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  targetAmount DECIMAL(15, 2) NOT NULL,
  currentAmount DECIMAL(15, 2) DEFAULT 0,
  targetDate DATE NOT NULL,
  assignedMember VARCHAR(100),
  createdDate DATE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

### 3️⃣ Configure Backend (.env)

Update `backend/.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=tabungan_bersama
PORT=5000
```

### 4️⃣ Start Backend Server

```bash
# From backend folder
npm run dev
```

Output harus seperti:
```
Server running at http://localhost:5000
```

### 5️⃣ Setup Frontend (Terminal/Tab Baru)

```bash
# From root folder (tabunganbersama)
npm start
```

Browser otomatis buka `http://localhost:3000`

## ✅ Verify Setup

**Backend check:**
```
curl http://localhost:5000/api/health
```
Response:
```json
{"status": "Backend server is running"}
```

**Frontend check:**
- Lihat loading animation
- Data harus muncul dari database MySQL

## 📂 Project Structure

```
tabunganbersama/
├── backend/                      # Backend (Node.js + Express)
│   ├── config/
│   │   └── database.js          # MySQL connection
│   ├── controllers/             # Business logic
│   ├── routes/                  # API endpoints
│   ├── server.js                # Express server
│   ├── database.sql             # Database schema
│   ├── .env                     # Environment config
│   └── package.json
├── src/                         # Frontend (React)
│   ├── components/
│   ├── services/
│   │   └── api.js              # API calls
│   ├── App.js                  # Main component (updated)
│   └── index.js
└── package.json
```

## 🔧 Troubleshooting

### ❌ "Cannot find module 'mysql2'"
```bash
cd backend
npm install mysql2
```

### ❌ "ECONNREFUSED" Error
- MySQL tidak jalan. Start MySQL service
- Check DB_HOST, DB_USER, DB_PASSWORD di `.env`

### ❌ "Unknown database"
```bash
mysql -u root -p < backend/database.sql
```

### ❌ PORT 5000 sudah digunakan
- Change PORT di backend/.env ke 5001, 5002, dll
- Update API_URL di src/services/api.js

### ❌ CORS Error
- Pastikan backend berjalan di localhost:5000
- Check frontend App.js loading state

### ❌ Data tidak muncul tapi tidak ada error
- Check browser console (F12)
- Check terminal backend untuk error messages
- Refresh halaman

## 📚 API Endpoints

### Members
- `GET /api/members` - Get all members
- `POST /api/members` - Create member
- `DELETE /api/members/:id` - Delete member

### Transactions
- `GET /api/transactions` - Get all transactions  
- `POST /api/transactions` - Create transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Goals
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create goal
- `DELETE /api/goals/:id` - Delete goal
- `PATCH /api/goals/:id/progress` - Update goal progress

## 🎯 Features

✅ Members Management (CRUD)
✅ Transaction Tracking (Setoran/Penarikan)
✅ Goals Management
✅ Auto-formatted Currency Input
✅ Dashboard with Statistics
✅ MySQL Persistent Database

## 🚀 Next Steps (Optional)

1. Deploy backend ke server (Heroku, DigitalOcean, AWS)
2. Deploy frontend ke Vercel atau Netlify
3. Setup backup database
4. Add authentication/login
5. Add more reporting features

---
**Happy Coding! 🎉**
