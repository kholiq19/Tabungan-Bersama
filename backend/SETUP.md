# Backend Setup Guide for Tabungan Bersama

## Prerequisites
- Node.js installed
- MySQL installed and running
- npm or yarn

## Setup Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Setup MySQL Database
- Open MySQL command line atau MySQL Workbench
- Run the SQL script dalam `database.sql`:
```bash
mysql -u root -p < database.sql
```

Atau copy-paste isi `database.sql` langsung ke MySQL workbench.

### 3. Configure Environment Variables
- File `.env` sudah ada di folder backend
- Update konfigurasi sesuai MySQL Anda:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=tabungan_bersama
PORT=5000
```

### 4. Start Backend Server
```bash
npm run dev
```
Server akan jalan di `http://localhost:5000`

### 5. Verify Backend
Buka browser, akses: `http://localhost:5000/api/health`
Harusnya return: `{"status": "Backend server is running"}`

## API Endpoints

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

## Troubleshooting

### Connection Error
- Pastikan MySQL running
- Check `.env` config sudah benar
- Verify database sudah created

### Port 5000 sudah digunakan
- Change PORT di `.env` ke port lain (5001, 5002, etc)
- Update proxy di `package.json` React juga

### Database Error
- Re-run `database.sql`
- Drop existing database dan buat ulang
```bash
mysql -u root -p -e "DROP DATABASE tabungan_bersama;"
mysql -u root -p < database.sql
```
