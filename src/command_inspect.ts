import {State} from "./state.js";
import {Pokemon} from "./pokeapi.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
    // Check if the Pokemon is in the local Pokedex
    const pokemonName = args[0];
    if(!state.pokedex[pokemonName]){
        console.log(`${pokemonName} is not in your Pokedex. Please catch it first.`);
        return;
    }
    const pokemon = state.pokedex[pokemonName];
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log("Stats:");
    for(const s of pokemon.stats){
        console.log(`  -${s.stat.name}: ${s.base_stat}`)
    }
    console.log("Types:")
    for(const t of pokemon.types){
        console.log(` - ${t.type.name}`)
    }
}