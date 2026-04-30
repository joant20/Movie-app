import classes from "./content.module.css"
import { MovieCard } from "../../Components/moviecard/MovieCard";
import { Peliculas } from "../../data/peliculas";

export function Content() {
  return (

    <main className={classes.content}>


      <div className={classes.listado}>
              {Peliculas.map((pelicula) => (
                  <MovieCard
                      key={pelicula.imdbID}
                      Title={pelicula.Title}
                      Year={pelicula.Year}
                      Type={pelicula.Type}
                      Poster={pelicula.Poster}
                  />
              ))}
          </div>  
    </main>
  )
}