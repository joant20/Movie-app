
import classes from './series.module.css'
import { MovieCard } from '../../Components/moviecard/MovieCard';
import {Series} from '../../data/series'

export function Serie() {
  return (
    <> 
      <div className={classes.listado}>
            {Series.map((serie) => (
              <MovieCard
                key={serie.imdbID}
                Title={serie.Title}
                Year={serie.Year}
                Type={serie.Type}
                Poster={serie.Poster}
              />      
              ))}
            </div>
            </>
  )
}