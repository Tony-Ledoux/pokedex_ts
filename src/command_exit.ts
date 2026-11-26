import type {State} from "./state.js";
export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");
    state.pokeAPI.closeCache();
    process.exit(0);
}