import React from 'react';
import PokemonCard, { PokemonCardSkeleton } from '../PokemonCard/PokemonCard.jsx';
import Header from '../Header/Header.jsx'
import styles from './Home.module.css';
import useFetchAllPokemonData from '../../hooks/useFetchAllPokemonData.js';
import { useState, useEffect, useMemo, useContext, useRef } from "react";
import { DarkModeContext } from '../../App';
import { TYPE_NAMES, formatName, getTypeColor } from '../../utils/pokemonUtils';

const PAGE_SIZE = 52;
const SKELETON_CARDS = 20;
// How many types the filter shows on wide screens before expanding it.
const COLLAPSED_TYPES = 6;

const Home = () => {
  // Using the useFetchAllPokemonData hook to get all Pokémon data.
  const { loading, allPokemonData } = useFetchAllPokemonData();
  // States for search, selected type and how many Pokémon are shown.
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showAllTypes, setShowAllTypes] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  // Marks the end of the grid for the infinite scroll.
  const loadMoreRef = useRef(null);
  // Accessing the DarkModeContext to determine if dark mode is enabled.
  const { isDarkMode } = useContext(DarkModeContext);

  // Show the first page again whenever the filters change.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, selectedType]);

  // Filter by search (name or number) and sort by number.
  const filteredPokemonData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase().replace(/^#/, '');
    const isNumber = /^\d+$/.test(query);

    const filtered = allPokemonData.filter(pokemon => {
      if (selectedType !== 'all' && !pokemon.types.includes(selectedType)) return false;
      if (!query) return true;
      if (isNumber) return String(pokemon.id).includes(String(Number(query)));
      return pokemon.name.toLowerCase().includes(query);
    });

    return filtered.sort((a, b) => a.id - b.id);
  }, [allPokemonData, selectedType, searchQuery]);

  const showedPokemonData = filteredPokemonData.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPokemonData.length;

  // Infinite scroll: show another page shortly before reaching the end of the grid.
  // It observes again after each page, in case the end is still in view.
  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisibleCount(count => count + PAGE_SIZE);
    }, { rootMargin: '1000px' });
    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  // Types visible while collapsed. A selected type outside the first ones takes the last place.
  const collapsedTypes = TYPE_NAMES.slice(0, COLLAPSED_TYPES);
  if (selectedType !== 'all' && !collapsedTypes.includes(selectedType)) {
    collapsedTypes[COLLAPSED_TYPES - 1] = selectedType;
  }

  const selectType = type => {
    setSelectedType(type);
    setShowAllTypes(false);
  };

  // Rendering the main component.
  return (
    <div className={`${styles.container} ${isDarkMode ? styles.darkMode : ''}`}>
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className={styles.main}>
        <div className={styles.toolbar}>
          <div className={styles.typeFilter} role="group" aria-label="Filter by type">
            {['all', ...TYPE_NAMES].map(type => {
              const isSelected = selectedType === type;
              const isExtra = !showAllTypes && type !== 'all' && !collapsedTypes.includes(type);
              const color = type === 'all' ? 'var(--text)' : getTypeColor(type);
              return (
                <button
                  key={type}
                  type="button"
                  className={`${styles.typeChip} ${isSelected ? styles.typeChipSelected : ''} ${isExtra ? styles.typeChipExtra : ''}`}
                  style={{ '--chip-color': color }}
                  aria-pressed={isSelected}
                  onClick={() => selectType(type)}
                >
                  {type === 'all' ? 'All' : formatName(type)}
                </button>
              );
            })}
            <button
              type="button"
              className={styles.moreTypes}
              aria-expanded={showAllTypes}
              onClick={() => setShowAllTypes(isShown => !isShown)}
            >
              {showAllTypes ? 'Fewer types' : 'More types'}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
          {!loading && (
            <p className={styles.resultCount}>
              {filteredPokemonData.length} Pokémon
            </p>
          )}
        </div>

        <section className={styles.cardContainer}>
          {loading && Array.from({ length: SKELETON_CARDS }, (_, i) => <PokemonCardSkeleton key={i} />)}
          {showedPokemonData.map(pokemon => (
            <PokemonCard key={pokemon.name} pokemon={pokemon} />
          ))}
        </section>

        {!loading && filteredPokemonData.length === 0 && (
          <div className={styles.pokemonNotFound}>
            <p>No Pokémon found</p>
          </div>
        )}

        {hasMore && <div ref={loadMoreRef} aria-hidden="true" />}
      </main>
    </div>
  );
}

export default Home;
