import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    profilePic: { type: String, default: '' },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    interests: { type: String, default: '' },
    visitedPlaces: [{
      name: String,
      group: String,
      image: String,
      visitedAt: { type: Date, default: Date.now }
    }],
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

const User = mongoose.model('User', userSchema);
export default User;


