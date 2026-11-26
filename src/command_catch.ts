import {State} from "./state.js";
import type {Pokemon} from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(args[0]);
    const chance = calculateCatchChance(pokemon);
    const randomValue = Math.random();
    if (randomValue < chance) {
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${pokemon.name} was caught!`); 
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
    
}

function calculateCatchChance(pokemon: Pokemon): number {
    // a pokemon with a lower base_experience is easier to catch
    const baseExperience = pokemon.base_experience ?? 255;
    const chance = 1 - baseExperience / 400;
    return Math.min(0.95, Math.max(0.15, chance));
}