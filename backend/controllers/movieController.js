import Movie from '../models/Movie.js';

// @desc    Add a new movie (Admin)
// @route   POST /api/movies
// @access  Public
export const addMovie = async (req, res) => {
    try {
        const { title, description, genre, releaseDate, status, coverImage } = req.body;

        const movie = await Movie.create({
            title,
            description,
            genre,
            releaseDate,
            status: status || 'pending',
            coverImage,
        });

        res.status(201).json(movie);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all movies (Admin)
// @route   GET /api/movies
// @access  Public
export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find({});
        res.json(movies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update movie status (allow or announce)
// @route   PUT /api/movies/:id/status
// @access  Public
export const updateMovieStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['pending', 'allowed', 'announced'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const movie = await Movie.findById(req.params.id);

        if (movie) {
            movie.status = status;
            const updatedMovie = await movie.save();
            res.json(updatedMovie);
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
