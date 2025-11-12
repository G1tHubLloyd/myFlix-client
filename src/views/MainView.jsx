import React, { useState } from 'react'
import MovieCard from '../components/MovieCard'

export default function MainView({ onMovieSelect }) {
    // movies array in MainView state (minimum 3 movies)
    const [movies] = useState([
        {
            id: 'm1',
            title: 'The First Adventure',
            description: 'An exciting journey of discovery.',
            image: 'https://via.placeholder.com/200x300?text=First+Adventure',
            genre: { name: 'Adventure', description: 'Explorer tales' },
            director: { name: 'Jane Doe', bio: 'Award winning director' },
            year: 2020
        },
        {
            id: 'm2',
            title: 'Space Mystery',
            description: 'A mysterious event unfolds in deep space.',
            image: 'https://via.placeholder.com/200x300?text=Space+Mystery',
            genre: { name: 'Sci-Fi', description: 'Futures and tech' },
            director: { name: 'John Smith', bio: 'Sci-fi visionary' },
            year: 2022
        },
        {
            id: 'm3',
            title: 'Hidden Truths',
            description: 'A drama about secrets and redemption.',
            image: 'https://via.placeholder.com/200x300?text=Hidden+Truths',
            genre: { name: 'Drama', description: 'Emotional storytelling' },
            director: { name: 'Alice Johnson', bio: 'Character-driven director' },
            year: 2019
        }
    ])

    return (
        <main className="main-view">
            <h1>MyFlix — Main View</h1>
            <div className="movie-grid">
                {movies.map((m) => (
                    <MovieCard key={m.id} movie={m} onClick={() => onMovieSelect(m)} />
                ))}
            </div>
        </main>
    )
}
