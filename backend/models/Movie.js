import mongoose from 'mongoose';

const movieSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        genre: { type: String, required: true },
        releaseDate: { type: Date, required: true },
        coverImage: { type: String, required: true },
        // Added to track ratings for the platform [cite: 266]
        averageRating: { type: Number, default: 0 },
        totalRatings: { type: Number, default: 0 },
        status: {
            type: String,
            enum: ['pending', 'allowed', 'announced'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;