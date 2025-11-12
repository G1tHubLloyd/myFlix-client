import React from 'react';

const MovieView = ({ movie, onBackClick }) => {
    const genreName = typeof movie.genre === 'string' ? movie.genre : movie.genre?.name;
    const directorName = typeof movie.director === 'string' ? movie.director : movie.director?.name;

    return (
        <div className="movie-view" style={{ padding: '20px' }}>
            <h2>{movie.title}</h2>
            <img src={movie.image} alt={movie.title} />
            <p><strong>Description:</strong> {movie.description}</p>
            <p><strong>Genre:</strong> {genreName}</p>
            <p><strong>Director:</strong> {directorName}</p>
            {movie.releaseYear && <p><strong>Year:</strong> {movie.releaseYear}</p>}
            {movie.duration && <p><strong>Duration:</strong> {movie.duration} min</p>}
            <button className="back-btn" onClick={onBackClick}>Back</button>
        </div>
    );
};

export default MovieView;
