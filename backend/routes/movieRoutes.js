import express from 'express';
import { addMovie, getMovies, updateMovieStatus } from '../controllers/movieController.js';

const router = express.Router();

router.route('/')
    .post(addMovie)
    .get(getMovies);

router.route('/:id/status')
    .put(updateMovieStatus);

export default router;
