# Inventory & Order Management System

A full-stack application for managing products, customers, and orders with automated inventory tracking.

## Features
- **Product Management**: Track SKU, price, and stock levels.
- **Customer Management**: Maintain customer records.
- **Order Processing**: Place orders with automatic stock reduction and validation.
- **Dashboard**: Real-time stats on your inventory.

## Tech Stack
- **Backend**: Python (FastAPI), SQLAlchemy, PostgreSQL
- **Frontend**: React (Vite), Tailwind CSS
- **Containerization**: Docker, Docker Compose

## Getting Started

### Prerequisites
- Docker and Docker Compose installed.

### Installation & Running
1. Clone the repository (or navigate to the project folder).
2. Run the following command to start all services:
   ```bash
   docker-compose up --build
   ```
3. Once the build is complete:
   - **Frontend**: Accessible at [http://localhost:3000](http://localhost:3000)
   - **Backend API**: Accessible at [http://localhost:8000](http://localhost:8000)
   - **API Docs (Swagger)**: [http://localhost:8000/docs](http://localhost:8000/docs)

## Environment Variables
The application uses the following default environment variables (configurable in `docker-compose.yml`):
- `DATABASE_URL`: Connection string for PostgreSQL.
- `VITE_API_URL`: URL for the backend API (used by the frontend).

## Business Rules
- **Unique SKU**: Each product must have a unique Stock Keeping Unit.
- **Unique Email**: Each customer must have a unique email address.
- **Inventory Validation**: Orders cannot be placed if the requested quantity exceeds current stock.
- **Automatic Stock Reduction**: Stock is automatically decremented when an order is successfully placed.
