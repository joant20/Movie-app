import {Peliculas} from "../../data/peliculas"
import {Series} from "../../data/series"
import classes from "./moviecard.module.css"

export function MovieCard({ Title, Year, Type, Poster }) {
  return (
    
    <article className={classes.moviecard}>
      <img className={classes.img} src={Poster} alt={Title} />
      <h2 className={classes.title} >{Title}</h2>
      <p className={classes.year} >{Year}</p>
      <p className={classes.type} >{Type}</p>
    </article>
  );
}