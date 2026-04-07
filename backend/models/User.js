import mongoose from 'mongoose';

const userSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        // Added role field to support Admin vs User modes [cite: 56, 271]
        role: { 
            type: String, 
            enum: ['user', 'admin'], 
            default: 'user' 
        },
    },
    { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;