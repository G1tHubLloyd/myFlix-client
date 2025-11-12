import React from 'react'

export default function MovieCard({ movie, onClick }) {
  return (
    <div className="movie-card" onClick={onClick} role="button" tabIndex={0}>
      <img className="movie-poster" src={movie.image} alt={movie.title} />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
      </div>
    </div>
  )
}
