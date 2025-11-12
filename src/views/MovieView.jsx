import React from 'react'

export default function MovieView({ movie, onBack }) {
    if (!movie) return null

    return (
        <section className="movie-view">
            <button className="back-btn" onClick={onBack}>&larr; Back</button>
            <div className="movie-detail">
                <img className="movie-detail-poster" src={movie.image} alt={movie.title} />
                <div className="movie-detail-info">
                    <h2>{movie.title} ({movie.year})</h2>
                    <p className="movie-description">{movie.description}</p>
                    <p><strong>Genre:</strong> {movie.genre?.name} — {movie.genre?.description}</p>
                    <p><strong>Director:</strong> {movie.director?.name} — {movie.director?.bio}</p>
                </div>
            </div>
        </section>
    )
}
