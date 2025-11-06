# MyStocksApp - Turborepo Project

A modern full-stack application built with Turborepo, featuring Next.js frontend, Fastify API, MongoDB, and Redis.

## 🚀 Tech Stack

- **Frontend**: Next.js 16 (React 19)
- **Backend**: Fastify 5
- **Database**: MongoDB 8
- **Cache**: Redis 7.4
- **Package Manager**: pnpm
- **Build System**: Turborepo 2.6

## 📁 Project Structure

```
MyStocksApp/
├── apps/
│   ├── web/          # Next.js frontend application
│   └── api/          # Fastify API application
├── packages/         # Shared packages
│   ├── eslint-config/
│   ├── typescript-config/
│   └── ui/
├── docker-compose.yml
├── turbo.json
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 18
- Docker and Docker Compose
- pnpm

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start all services (frontend, API, MongoDB, Redis):
```bash
pnpm run start:all
```

This command will:
- Start MongoDB and Redis containers
- Start the Next.js development server (port 3000)
- Start the Fastify API server (port 3001)

### Available Scripts

- `pnpm run dev` - Start development servers
- `pnpm run build` - Build all applications
- `pnpm run lint` - Lint all applications
- `pnpm run start:all` - Start all services including Docker containers
- `pnpm run stop:all` - Stop all services
- `pnpm run docker:up` - Start Docker containers only
- `pnpm run docker:down` - Stop Docker containers

## 🔗 API Endpoints

The Fastify API provides the following endpoints:

- `GET /health` - Health check with database status
- `GET /api` - Basic API information
- `GET /api/test-mongo` - Test MongoDB connection
- `GET /api/test-redis` - Test Redis connection

## 🌐 Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# MongoDB Configuration
MONGODB_URI=mongodb://admin:password123@localhost:27017/myapp

# Redis Configuration
REDIS_URL=redis://localhost:6379

# API Configuration
PORT=3001

# Web Configuration (Next.js)
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🔧 Development

### Frontend (Next.js)
- Location: `apps/web/`
- Port: 3000
- Framework: Next.js 16 with React 19

### API (Fastify)
- Location: `apps/api/`
- Port: 3001
- Framework: Fastify 5

### Databases
- **MongoDB**: Port 27017 (username: admin, password: password123)
- **Redis**: Port 6379

## 🧪 Testing the Application

1. Start all services with `pnpm run start:all`
2. Open http://localhost:3000 in your browser
3. Use the web interface to:
   - Check system health
   - Test MongoDB connection
   - Test Redis connection

## 📦 Package Management

This project uses pnpm workspaces. Dependencies are managed at:
- Root level: Shared development dependencies
- App level: Application-specific dependencies
- Package level: Shared library dependencies

## 🚀 Deployment

The project is configured for easy deployment:

1. Build all applications: `pnpm run build`
2. The API can be containerized separately if needed
3. The web app can be deployed to Vercel or similar platforms

## 🤝 Contributing

1. Make your changes
2. Run `pnpm run lint` to ensure code quality
3. Test your changes with `pnpm run dev`
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
