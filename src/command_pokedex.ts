import { State } from "./state.js";
import { Pokemon } from "./pokeapi.js";

export async function commandPokedex(state:State):Promise<void> {
    const names = Object.keys(state.pokedex);
   console.log("Your Pokedex:")
   if(names.length === 0){
    console.log("you haven't caught any pokemon")
    return;
   }
   for(const name of names){
    console.log(`  - ${name}`)
   }
}