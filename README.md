# Expense Tracker App 💰

A modern expense tracking application built with Next.js, Node.js, PostgreSQL, and Docker. Track your expenses with a beautiful UI and full user authentication.

![Expense Tracker](https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-16-green?style=for-the-badge&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13-blue?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-✓-blue?style=for-the-badge&logo=docker)

## ✨ Features

- 🔐 User authentication (Register/Login)
- 💰 Add, view, and delete expenses
- 📊 Categorize expenses (Food, Transportation, Shopping, etc.)
- 📱 Fully responsive design
- 🐳 Docker containerization
- 🗄️ PostgreSQL database
- 🎨 Modern CSS with animations
- 🔍 Expense filtering by category
- 📈 Total expense calculation

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 16+ (for local development)
- Git

### Local Development with Docker

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/expense-tracker.git
   cd expense-tracker
   ```

2. **Start the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - PostgreSQL: localhost:5433

4. **Create your account**
   - Open http://localhost:3000
   - Click "Register" to create a new account
   - Start adding your expenses!

### Without Docker (Development)

1. **Start PostgreSQL**
   ```bash
   # Install PostgreSQL locally or use Docker
   docker run --name expense-postgres -e POSTGRES_DB=expense_db -e POSTGRES_USER=expense_user -e POSTGRES_PASSWORD=expense_password -p 5432:5432 -d postgres:13
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## 📦 Project Structure

```
expense-tracker/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── index.js
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── package.json
├── frontend/
│   ├── Dockerfile
│   ├── pages/
│   ├── components/
│   ├── styles/
│   └── package.json
├── .gitignore
└── README.md
```

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | User registration |
| POST | `/api/login` | User login |
| GET | `/api/expenses` | Get user expenses |
| POST | `/api/expenses` | Create new expense |
| DELETE | `/api/expenses/:id` | Delete expense |

## 🐳 Docker Commands

```bash
# Build and start containers
docker-compose up --build

# Start containers in background
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs
docker-compose logs -f

# Run specific service
docker-compose up frontend
docker-compose up backend

# Remove volumes (warning: deletes data)
docker-compose down -v
```

## 🌐 Deployment

### Railway Deployment

This application is configured for easy deployment on Railway:

1. Fork this repository
2. Connect your GitHub account to Railway
3. Create new project from GitHub repo
4. Add environment variables in Railway dashboard
5. Deploy automatically

### Environment Variables

Create a `.env` file in the backend directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_db
DB_USER=expense_user
DB_PASSWORD=expense_password
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

## 🎨 Customization

### Adding New Expense Categories

Edit the category options in:
- `frontend/components/ExpenseForm.js`
- `backend/index.js` (if adding server-side validation)

### Styling

The application uses modern CSS with CSS variables for easy theming. Modify colors in `frontend/styles/globals.css`:

```css
:root {
  --primary-color: #4361ee;
  --secondary-color: #3a0ca3;
  /* Add your custom colors */
}
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or issues:

1. Check the [Docker documentation](https://docs.docker.com/)
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Open an issue on GitHub

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Docker community for containerization tools
- PostgreSQL for reliable database management

---

**Happy expense tracking! 💸📊**
