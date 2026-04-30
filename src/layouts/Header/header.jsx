
import classes from './header.module.css'
import { Logo } from '../logo/Logo';
import { SearchBar } from '../../Components/search/SearchBar';
import { Pelicula } from '../../pages/peliculas/peliculas';
import { Serie } from '../../pages/Series/series';
import {Link} from 'react-router'


export function Header() {


const links = [
  {label:"Home", href: "/"},
  {label:"Series", href: "/serie"},
  {label:"Peliculas", href: "/pelicula"}
];



  return (
   
    <header className={classes.header}>
       <div className={classes.LogoContainer}>
      <Logo className={classes.logo} />
      <h1 className={classes.h1}>Getpeliculas</h1>
      </div>
     

      <nav className={classes.nav}>
          {links.map((link) => (
            <Link className={classes.navlink} to={link.href} key={link.href}>
             {link.label}
              
            </Link>
          ))}
      </nav>
    </header>
  )
}