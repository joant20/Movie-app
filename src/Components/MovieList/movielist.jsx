import {
  Stack,
  Card,
  Text,
  Image,
  Heading,
  RatingGroup,
  SimpleGrid
} from "@chakra-ui/react";

import { Peliculas } from "../../data/peliculas";
import Classes from "./movielist.module.css";

export function MovieList() {
  return (
    <SimpleGrid className={Classes.SimpleGrid}  columns={{ base: 2, md: 3, lg: 5 }}
    spacing={6}
    p={5}>
      {Peliculas.map((pelicula) => (
        
        <Card.Root
        key={pelicula.imdbID}
        className={Classes.card}
        >

          
          <Image
            src={pelicula.Poster}
            alt={pelicula.Title}
            className={Classes.image}
          />

         
          
            <Card.Body flex="1">
              <Heading size="sm" noOfLines={2}  >{pelicula.Title}</Heading>

              <Text>
                {pelicula.Type} {pelicula.Year}
              </Text>
            </Card.Body>

            <Card.Footer >
              <RatingGroup.Root count={5} defaultValue={3} size="md">
                <RatingGroup.Control />
              </RatingGroup.Root>
            </Card.Footer>
         

        </Card.Root>
      ))}
    </SimpleGrid>
  );
}