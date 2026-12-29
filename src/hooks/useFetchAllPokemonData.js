import { useState, useEffect } from "react";
import { TYPE_NAMES, getIdFromUrl } from "../utils/pokemonUtils";

const API_URL = 'https://pokeapi.co/api/v2';

const getJson = async (url, signal) => {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return response.json();
};

// Fetches every Pokémon with its id and types. The types come from the 18 type lists,
// so the grid doesn't need a request per Pokémon to be drawn.
const useFetchAllPokemonData = () => {
  const [loading, setLoading] = useState(true);
  const [allPokemonData, setAllPokemonData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    // If a type list fails, its Pokémon are still shown, without that type.
    const getPokemonOfType = async (type) => {
      try {
        const data = await getJson(`${API_URL}/type/${type}`, signal);
        return data.pokemon.map(({ slot, pokemon }) => ({ slot, type, name: pokemon.name }));
      } catch (error) {
        if (error.name !== 'AbortError') console.error('Error fetching data:', error);
        return [];
      }
    };

    const getAllPokemonData = async () => {
      try {
        const [list, ...typeLists] = await Promise.all([
          getJson(`${API_URL}/pokemon?limit=10000`, signal),
          ...TYPE_NAMES.map(getPokemonOfType),
        ]);

        const typesByName = new Map();
        typeLists.flat().sort((a, b) => a.slot - b.slot).forEach(({ name, type }) => {
          typesByName.set(name, [...(typesByName.get(name) || []), type]);
        });

        setAllPokemonData(list.results.map(({ name, url }) => ({
          name, url, id: getIdFromUrl(url), types: typesByName.get(name) || [],
        })));
        setLoading(false);
      } catch (error) {
        if (error.name !== 'AbortError') console.error('Error fetching data:', error);
      }
    };

    getAllPokemonData();

    return () => controller.abort();
  }, []);

  return { loading, allPokemonData };
};

export default useFetchAllPokemonData;
