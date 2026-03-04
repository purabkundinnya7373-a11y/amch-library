# Environment configuration for AMCH Library Management System

Follow these steps to configure your environment:

1.  **MongoDB Atlas**: 
    - Create a project and a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
    - Under "Database Access", create a user with "Read and write to any database" permissions.
    - Under "Network Access", allow your IP address.
    - Get the connection string and replace the `MONGODB_URI` in `.env`.

2.  **JWT Secret**:
    - Change `JWT_SECRET` to a long, random string for security.

3.  **Port**:
    - The default port is `5000`. If you change it, ensure the frontend API calls are updated.
