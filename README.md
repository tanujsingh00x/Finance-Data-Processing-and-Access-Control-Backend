--- Finance Dashboard Backend API ---

--- Overview ---

This project is a **Finance Data Processing and Access Control Backend** built using **Node.js, Express, and MongoDB**.

It provides APIs for managing users, financial records, and dashboard analytics with **role-based access control**.

The system is designed to simulate a real-world backend for a finance dashboard where different users interact with data based on their roles.


--- Features ---

--- Authentication & Authorization ---

 JWT-based authentication
 Role-based access control:

   **Viewer** → Can view dashboard only
   **Analyst** → Can view records & analytics
   **Admin** → Full access (users + records)


--- User Management ---

 Register & login users
 Assign roles (viewer, analyst, admin)
 Activate / deactivate users
 Admin-only user management APIs


--- Financial Records ---

 Create, update, delete records (Admin only)
 View records (Admin & Analyst)
 Fields:

   Amount
   Type (Income / Expense)
   Category
   Date
   Notes


--- Filtering & Pagination ---

 Filter by:

   Type
   Category
   Date range
 Pagination support:

   `page`
   `limit`



--- Dashboard APIs ---

 Total Income
 Total Expense
 Net Balance
 Category-wise breakdown
 Monthly trends
 Recent transactions


--- Tech Stack ---

**Backend:** Node.js, Express
**Database:** MongoDB (Mongoose)
**Authentication:** JWT
**Validation:** express-validator


--- Project Structure ---

```
finance-dashboard-backend/
│
├── models/
├── routes/
├── middleware/
├── utils/
├── app.js
├── server.js
└── .env
```


--- Setup Instructions ---

--- Clone Repository ---

```
git clone <your-repo-link>
cd finance-dashboard-backend
```

--- Install Dependencies ---

```
npm install
```

--- Configure Environment Variables ---

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

--- Run Server ---

```
node server.js
```

--- API Endpoints ---

--- Auth ---

 `POST /api/auth/register`
 `POST /api/auth/login`



--- Users (Admin Only) ---

 `GET /api/users`
 `PATCH /api/users/:id`


--- Records ---

 `POST /api/records` (Admin)
 `GET /api/records` (Admin, Analyst)
 `PUT /api/records/:id` (Admin)
 `DELETE /api/records/:id` (Admin)



--- Dashboard ---

 `GET /api/dashboard/summary`
 `GET /api/dashboard/category`
 `GET /api/dashboard/monthly`
 `GET /api/dashboard/recent`


--- Assumptions ---

 Authentication is simplified using JWT
 No email verification implemented
 Single-tenant system (no organizations)
 Data is not soft-deleted (hard delete used)


--- Error Handling ---

 Proper HTTP status codes used
 Validation errors handled using express-validator
 Centralized error handler for server errors



--- Author ---

Tanuj Singh


--- Conclusion ---

This project demonstrates:

 Clean backend architecture
 Role-based access control
 Data modeling & aggregation
 Real-world API design practices

It is designed to showcase backend engineering skills with a focus on clarity, maintainability, and logical structure.
