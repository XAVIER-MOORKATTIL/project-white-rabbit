const mongoose = require('mongoose');

const OmegaNodeSchema = new mongoose.Schema({
  quantumId: { type: String, required: true },
  nitrogenIsotopeVariance: { type: Number, default: 15.0 }, // Non-Biological Marker
  status: { type: String, default: "MIGRATED_TO_BACKEND" },
  lastSync: { type: Date, default: Date.now }
});

module.exports = mongoose.model('OmegaNode', OmegaNodeSchema);