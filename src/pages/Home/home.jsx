import  classes from "./home.module.css";
import { useState } from "react";
import { Peliculas } from "../../data/peliculas";
import { Series } from "../../data/series";
import { MovieCard } from "../../Components/moviecard/MovieCard";
import { SearchBar } from "../../Components/search/SearchBar";
import {Header} from "../../layouts/Header/header";

export function Home() {
  const [buscar, setBuscar] = useState("");
  const [resultado, setResultado] = useState([]);

  const todos = [...Peliculas, ...Series];

  const handleInputChange = (e) => {
    const valor = e.target.value;
    setBuscar(valor);

    const resultado = todos.filter((item) =>
      item.Title.toLowerCase().includes(valor.toLowerCase())

    );
    setResultado(resultado);

  };

    const peliculasMostrar =
    buscar.trim() === "" ? Peliculas : resultado;

  return (
    <>
     
      <SearchBar buscar={buscar} handleInputChange={handleInputChange} />
      <div className={classes.listado}>
        {peliculasMostrar.map((item) => (
            <MovieCard
                key={item.imdbID}
                Title={item.Title}
                Year={item.Year}
                Type={item.Type}
                Poster={item.Poster}
            />
        ))}
    </div>  
      </> 
  );
}


