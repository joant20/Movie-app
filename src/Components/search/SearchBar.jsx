import classes from "./searchbar.module.css"

//esto es el input del buscador, que se encuentra en la pagina de inicio, y se encarga de actualizar el estado del buscador y el resultado de la busqueda cada vez que el usuario escribe algo en el input

export function SearchBar({ buscar,  handleInputChange }) {
  return (
    <div className={classes.buscador}>
      <input className={classes.input} 
      type="text"
      placeholder="Buscar..."
      value={buscar}
      onChange={handleInputChange} />
    </div>

  );
}