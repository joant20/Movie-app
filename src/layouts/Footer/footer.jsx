import classes from "./footer.module.css"
import { FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";
import { MdHome } from "react-icons/md";
import { FaFilm } from "react-icons/fa";

export function Footer() {
  return (
    <footer className={classes.footer}>
      <p className={classes.p}>Buscador de Peliculas</p>
      <p className={classes.sello}>Talendig © 2026</p>

    </footer>
  )
}