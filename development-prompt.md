### Prompt 1 – Project Setup

I want to develop an Employee Task Management System using the MERN stack. The frontend should use React.js and the backend should use Node.js and Express.js with MongoDB as the database. Set up separate frontend and backend folders with a clean MVC-based backend structure. Install the necessary dependencies and configure the Express server and MongoDB connection. Use ES modules in the backend.

### Prompt 2 – User Model

Create a Mongoose User model for an Employee Task Management System using Node.js and CommonJS. Include name, email, password and role fields. The role should support admin and employee, with employee as the default role. Add validation, unique email and timestamps.

### Prompt 3 – Task Model

Create a Mongoose Task model using CommonJS. Include title, description, priority, assignedTo and status fields. Priority should support Low, Medium and High. Status should support Pending, In Progress and Completed. The assignedTo field should reference the User model using ObjectId. Add timestamps and appropriate validation.

### Prompt 4 – Authentication

Implement user registration and login functionality for an Employee Task Management System using Node.js, Express.js, MongoDB and CommonJS. Use bcryptjs to hash passwords and JSON Web Tokens for authentication. Support admin and employee roles. Return the JWT token and user information after successful login. Include basic validation and error handling.

### Prompt 5 – Authentication Middleware

Create Express middleware for JWT authentication and role-based authorization. Verify the JWT from the Authorization Bearer header, decode the user ID and role, and attach the decoded information to the request object. Create separate middleware functions for admin-only and employee-only routes.

### Prompt 6 – Task CRUD APIs

Create REST APIs for an Employee Task Management System using Express.js, MongoDB and Mongoose with CommonJS. Implement task creation, retrieving all tasks, updating tasks and deleting tasks. Each task should have title, description, priority, assigned employee and status. Add input validation and error handling.

### Prompt 7 – Role-Based Task Management

Implement role-based task management. Administrators should be able to create, assign, edit and delete tasks. Employees should only see tasks assigned to them and should only be allowed to update their task status. Use JWT authentication and middleware.

### Prompt 8 – Dashboard Statistics

Create an API to retrieve dashboard statistics from MongoDB, including total tasks, completed tasks and pending tasks. Restrict this endpoint to administrators.

### Prompt 9 – Task Filtering and Employee Listing

Create an API to filter tasks based on status using query parameters. Also create an API to retrieve the list of employees with their names, email addresses and MongoDB IDs so administrators can assign tasks.

### Prompt 10 – React Project Setup

Create a React frontend using Vite for an Employee Task Management System. Install and configure React Router DOM, Axios, Bootstrap, React Icons and React Toastify. Organize the application into components, pages and services folders.

### Prompt 11 – Login and Registration

Develop responsive login and employee registration pages using React functional components and useState. Connect the pages to the Express authentication APIs using Axios. Store the JWT token and user details after successful login and redirect users based on their roles.

### Prompt 12 – Admin Dashboard

Create an admin dashboard using React and Bootstrap. Display total tasks, completed tasks and pending tasks. Include a task creation form with title, description, priority and employee assignment. Display all tasks in a table with edit, delete and status filtering functionality.

### Prompt 13 – Employee Dashboard

Create an employee dashboard where logged-in employees can view their assigned tasks. Display task title, description and priority. Allow employees to update their task status to Pending, In Progress or Completed. Connect the dashboard to the backend using Axios.

### Prompt 14 – Responsive Styling

Create responsive styling for the Employee Task Management System using Bootstrap and CSS. Ensure the login page, registration page, admin dashboard, task table and employee dashboard work properly on desktop, tablet and mobile screens.