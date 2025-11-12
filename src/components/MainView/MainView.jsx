import React, { useState } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import MovieView from '../MovieView/MovieView'

const MainView = () => {
    // Mock data shaped to match a typical API response you'll later integrate
    const [movies] = useState([
        {
            _id: '1',
            title: 'Inception',
            description: 'A thief who steals corporate secrets through dream-sharing technology.',
            image: '/images/inception.jpeg',
            genre: { name: 'Sci-Fi', description: 'Science fiction films' },
            director: { name: 'Christopher Nolan', bio: 'British-American film director', birthYear: 1970 },
            releaseYear: 2010,
            duration: 148,
            actors: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt'],
            featured: true
        },
        {
            _id: '2',
            title: 'The Matrix',
            description: 'A computer hacker learns about the true nature of reality.',
            image: '/images/matrix.jpeg',
            genre: { name: 'Action', description: 'Action packed films' },
            director: { name: 'The Wachowskis', bio: 'Sibling filmmaking duo', birthYear: null },
            releaseYear: 1999,
            duration: 136,
            actors: ['Keanu Reeves', 'Laurence Fishburne'],
            featured: false
        },
        {
            _id: '3',
            title: 'Interstellar',
            description: 'A team of explorers travel through a wormhole in space.',
            image: '/images/interstellar.jpeg',
            genre: { name: 'Adventure', description: 'Adventure and exploration' },
            director: { name: 'Christopher Nolan', bio: 'British-American film director', birthYear: 1970 },
            releaseYear: 2014,
            duration: 169,
            actors: ['Matthew McConaughey', 'Anne Hathaway'],
            featured: false
        }
    ])

    const [selectedMovie, setSelectedMovie] = useState(null)

    return (
        <div className="main-view">
            {selectedMovie ? (
                <MovieView movie={selectedMovie} onBackClick={() => setSelectedMovie(null)} />
            ) : (
                <>
                    <h1>My_Flix Movie</h1>
                    <div className="movie-grid">
                        {movies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} onMovieClick={setSelectedMovie} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default MainView
