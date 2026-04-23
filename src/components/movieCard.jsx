import "../css/movieCard.css"
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({movie}){
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)

    function FvrtClicked(e){
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    };

    return (
        <div className="MovieCard">
            <div className="MoviePoster">
                <img src={`https://image.tmdb.org/t/p/w1280${movie.poster_path}`} alt={movie.title} />
                <div className="MovieOverlay">
                    <button className={`FvrtBtn ${favorite ? "active" : ""}`} onClick={FvrtClicked}>
                        ❤
                    </button>
                </div>
            </div>
            <div className="MovieInfo">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
};

export default MovieCard;