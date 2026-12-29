import { useState, useEffect } from "react";
import { parseEvolutionChain } from "../utils/pokemonUtils";

// Fetches a Pokémon with its species (genus) and evolution chain, by name or id.
const usePokemonDetails = (nameOrId) => {
  const [details, setDetails] = useState({ loading: true, error: false, pokemon: null, genus: '', evolution: [] });

  useEffect(() => {
    if (!nameOrId) return;

    const controller = new AbortController();
    const { signal } = controller;

    const getJson = async (url) => {
      const response = await fetch(url, { signal });
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      return response.json();
    };

    const load = async () => {
      setDetails(prev => ({ ...prev, loading: true, error: false }));
      try {
        const pokemon = await getJson(`https://pokeapi.co/api/v2/pokemon/${String(nameOrId).toLowerCase()}`);
        let genus = '';
        let evolution = [];

        try {
          const species = await getJson(pokemon.species.url);
          const english = species.genera.find(entry => entry.language.name === 'en');
          genus = english ? english.genus : '';

          if (species.evolution_chain) {
            const chain = await getJson(species.evolution_chain.url);
            evolution = parseEvolutionChain(chain.chain);
          }
        } catch (error) {
          if (error.name === 'AbortError') throw error;
          // Species and evolution are extras: show the Pokémon without them.
        }

        setDetails({ loading: false, error: false, pokemon, genus, evolution });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching data:', error);
          setDetails({ loading: false, error: true, pokemon: null, genus: '', evolution: [] });
        }
      }
    };

    load();

    return () => controller.abort();
  }, [nameOrId]);

  return details;
};

export default usePokemonDetails;
