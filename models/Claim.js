import mongoose from "mongoose";

const ClaimSchema = new mongoose.Schema({
  claimId: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  policyNumber: { type: String, required: true },
  incidentDate: { type: Date, required: true },
  amount: { type: Number, required: true },
  description: { type: String },
  attachments: [{ 
    filename: String, 
    url: String, 
    mimetype: String 
  }],
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'denied'], 
    default: 'pending' 
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ClaimSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Claim', ClaimSchema);