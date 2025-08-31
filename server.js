const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');
const cors = require('cors');
const { login, register, getUserDetails } = require('./Controller/userController.js');
const mongoose = require('mongoose');
//New adminpanel
const adminRoutes = require('./Routes/adminRoutes');
const userRoutes = require("./Routes/userRoutes");

// Ensure DATABASE_URL exists
if (!process.env.MONGO_DB_URL) {
  console.error("❌ MONGO_DB_URL is not defined in .env");
  process.exit(1); // stop the server
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_DB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ Successfully connected to database");
})
.catch((error) => {
  console.error("❌ Database connection failed. Exiting now...");
  console.error(error);
  process.exit(1);
});

const app = express();

// Enable CORS for all routes
app.use(cors({ origin: '*' }));

app.use(bodyParser.json());

// Routes
app.post('/api/login', login);
app.post('/api/register', register);
app.post('/api/getUserDetails', getUserDetails);
app.use("/api/user", userRoutes);
app.use('/api/admin', adminRoutes);


// Use PORT from .env (default to 8000 if not set)
const PORT = process.env.PORT || 8000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


// Mount the new admin routes
//const adminRoutes = require("./routes/admin");
//app.use("/api/admin", adminRoutes);

