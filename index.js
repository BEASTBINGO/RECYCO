const express = require('express');
const cors = require('cors');
const app = express();

const authRoutes = require('./recyco-backend/routes/auth');
const profileRoutes = require('./recyco-backend/routes/profile');
const requestRoutes = require('./recyco-backend/routes/requests');
const vendorRoutes = require('./recyco-backend/routes/vendors');
const adminRoutes = require('./recyco-backend/routes/admin');


app.use(cors());
app.use(express.json());

// --- API ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/admin', adminRoutes);

const PORT = 3001;
app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`); });

