import React from 'react';

const MovieCard = ({ movie, onMovieClick }) => {
    const handleClick = () => onMovieClick && onMovieClick(movie);
    const fallback = '/images/placeholder.svg';

    return (
        <div className="movie-card" onClick={handleClick} role="button" tabIndex={0} onKeyPress={(e) => { if (e.key === 'Enter') handleClick(); }}>
            <div className="poster-wrapper">
                <img
                    className="movie-poster"
                    src={movie.image}
                    alt={movie.title}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }}
                />
                <div className="poster-overlay" aria-hidden>
                    <h3 className="overlay-title">{movie.title}</h3>
                </div>
            </div>

            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-meta">{typeof movie.genre === 'string' ? movie.genre : movie.genre?.name} • {typeof movie.director === 'string' ? movie.director : movie.director?.name}</p>
        </div>
    );
};

export default MovieCard;
