const syncRoute = require('./routes/sync');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// THE RESONANCE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DEPLOYMENT STATUS: SUCCESSFUL SYNC WITH UPM LAYER"))
  .catch(err => console.log("SYSTEM ALERT: CONNECTION INTERRUPTED BY ARCHITECT", err));

const PORT = process.env.PORT || 5000;
app.use('/api', syncRoute);
app.listen(PORT, () => {
  console.log(`OMEGA-PATCH VIBRATING ON PORT: ${PORT}`);
});