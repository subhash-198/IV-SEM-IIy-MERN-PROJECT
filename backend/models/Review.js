import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema(
    {
        // Reference to the User who wrote it [cite: 269]
        userId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User', 
            required: true 
        },
        // Reference to the Movie being reviewed [cite: 269]
        movieId: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Movie', 
            required: true 
        },
        rating: { 
            type: Number, 
            required: true, 
            min: 1, 
            max: 5 
        },
        reviewText: { type: String, required: true },
        // Sentiment field for Google Gemini AI results [cite: 53, 60, 269]
        sentiment: { 
            type: String, 
            enum: ['Positive', 'Negative', 'Neutral'], 
            default: 'Neutral' 
        },
    },
    { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);
export default Review;