import {State} from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
    console.log(`Pokedex > Exploring ${args[0]} ...`);
    const location = await state.pokeAPI.fetchLocation(args[0]);
    const pokemon = location.pokemon_encounters.map(encounter => encounter.pokemon.name);
    console.log(`Found Pokemon:`);
    for (const p of pokemon) {
        console.log(`- ${p}`);
    }
}