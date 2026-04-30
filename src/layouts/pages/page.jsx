
import { Content } from "../content/content";
import { Footer } from "../Footer/footer";
import classes from "./page.module.css"
import { SearchBar } from "../../Components/search/SearchBar";

export function Page() {
  return (
    <div className={classes.page}>
      <Content/>
        
      </div>
  )
}