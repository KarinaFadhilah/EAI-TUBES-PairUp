# PairUp

PairUp is a platform that helps users find projects, form teams, and collaborate. 

This project is built using a modern **Microservices Architecture** with a **React Frontend**, **Apollo GraphQL Federation** (API Gateway), and **RabbitMQ** (Message Broker) for asynchronous event-driven communication.

## 🚀 Architecture Overview
- **Frontend (Client)**: React.js application running on port `3000`.
- **Gateway**: Apollo Federation Gateway running on port `4000`. It stitches together the subgraphs from the core microservices.
- **Core Microservices**:
  - `user-service` (Port: 4001) - Manages user profiles.
  - `project-service` (Port: 4002) - Manages projects and their CRUD operations.
  - `team-service` (Port: 4003) - Manages teams, applications, and Kanban tasks.
- **Message Broker**: RabbitMQ used for asynchronous events.
- **Consumer Service**:
  - `notification-service` - Listens to RabbitMQ events and logs mock email notifications.
- **Database**: PostgreSQL (`pairup_db`) managed via Docker Compose and Sequelize ORM.

---

## 🛠️ Prerequisites
Before running this project, ensure you have the following installed on your machine:
- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **Docker** and **Docker Compose**

---

## 🏃‍♂️ How to Run the Project

### 1. Start the Backend Infrastructure (Docker)
The backend services, API gateway, RabbitMQ, and Database are all containerized using Docker Compose.

1. Open your terminal at the root directory of the project.
2. Run the following command to build and start all containers in the background:
   ```bash
   docker-compose up -d --build
   ```
3. Wait for a few moments for the database and RabbitMQ to initialize. The Gateway will be accessible at `http://localhost:4000/`.

### 2. Start the Frontend Application (Local)
The React frontend requires its own dependencies to run locally.

1. Open a new terminal window.
2. Navigate into the `client` directory:
   ```bash
   cd client
   ```
3. Install the dependencies (only required the first time):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. The frontend will automatically open in your default browser at `http://localhost:3000`.

---

## 🛑 How to Stop the Project

To stop the backend services and remove the running containers, execute:
```bash
docker-compose down
```

To stop the frontend, simply press `Ctrl + C` in the terminal where the React app is running.

---

## 🧹 Troubleshooting
- If you encounter database migration issues or want a clean slate, you can wipe the database volume using:
  ```bash
  docker-compose down -v
  ```
- If the Gateway fails to fetch subgraphs on the first boot (because it starts faster than the sub-services), you can manually restart it:
  ```bash
  docker-compose restart gateway
  ```
