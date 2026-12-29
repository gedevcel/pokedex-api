import React from 'react';
import styles from './PokemonEntry.module.css';
import PokemonEntrySkeleton, { EvolutionSkeleton } from './PokemonEntrySkeleton.jsx';
import Artwork from '../Artwork/Artwork.jsx';
import Evolution from './Evolution.jsx';
import WeightIcon from '../Icons/WeightIcon.jsx';
import RulerIcon from '../Icons/RulerIcon.jsx';
import BackgroundPokeball from '../../assets/icons/pokeball-card-bg.png';
import usePokemonDetails from '../../hooks/usePokemonDetails';
import { DarkModeContext } from '../../App';
import { useContext, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  getTypeColor, getReadableTextColor, hexToRgb, formatName, formatNumber,
  formatStatName, calculatePercetage, formatWeight, formatHeight, getTypeMatchups,
} from '../../utils/pokemonUtils';

const LAST_POKEDEX_NUMBER = 1025;

const PokemonEntry = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode } = useContext(DarkModeContext);
  const { loading, error, pokemon: loadedPokemon, genus, evolution } = usePokemonDetails(name);
  // Until the details load, use the data the grid card already had.
  const preview = location.state?.preview?.name === name ? location.state.preview : null;
  const pokemon = loadedPokemon || preview;
  const isEvolutionLoading = loading && !loadedPokemon;
  const dialogRef = useRef(null);
  const openedFromGrid = Boolean(location.state && location.state.fromGrid);

  // Close: go back to the grid if we came from it, so its scroll position is kept.
  const close = useCallback(() => {
    if (openedFromGrid) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate, openedFromGrid]);

  // Show another Pokémon in the same modal, without adding history entries.
  const show = (nameOrId) => {
    navigate(`/pokemon/${nameOrId}`, { replace: true, state: { fromGrid: openedFromGrid } });
  };

  // Lock page scroll behind the modal, keeping the scrollbar's width so the grid doesn't shift.
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, []);

  // Close with Escape.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [close]);

  // Move focus into the dialog when it opens, without scrolling it.
  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
  }, []);

  const closeButton = (
    <button type="button" className={styles.closeButton} onClick={close} aria-label="Close">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  );

  let content;

  if (!pokemon && !error) {
    content = <PokemonEntrySkeleton closeButton={closeButton} />;
  } else if (!pokemon) {
    content = (
      <div className={styles.placeholder}>
        <p id="pokemon-name">Could not load this Pokémon.</p>
        {closeButton}
      </div>
    );
  } else {
    const types = pokemon.types.map(({ type }) => type.name);
    const id = pokemon.id;
    const total = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    const { weaknesses, resistances } = getTypeMatchups(types);
    const hasNeighbours = id <= LAST_POKEDEX_NUMBER;

    content = (
      <>
        <div className={styles.hero}>
          <div className={styles.heroBackground}>
            <img className={styles.backgroundPokeball} src={BackgroundPokeball} alt="" />
          </div>
          <div className={styles.heroTop}>
            <h2 id="pokemon-name" className={styles.pokemonName}>{formatName(pokemon.name)}</h2>
            {genus && <span className={styles.genus}>{genus}</span>}
            <div className={styles.heroActions}>
              {hasNeighbours && (
                <>
                  <button type="button" className={styles.pillButton} onClick={() => show(id - 1)} disabled={id <= 1} aria-label="Previous Pokémon">
                    ‹ #{formatNumber(Math.max(id - 1, 1))}
                  </button>
                  <button type="button" className={styles.pillButton} onClick={() => show(id + 1)} disabled={id >= LAST_POKEDEX_NUMBER} aria-label="Next Pokémon">
                    #{formatNumber(id + 1)} ›
                  </button>
                </>
              )}
              <span className={styles.pokemonId}>#{formatNumber(id)}</span>
              {closeButton}
            </div>
          </div>
          <Artwork key={id} id={id} full className={styles.pokemonSprite} alt={`${formatName(pokemon.name)} official artwork`} />
        </div>

        <div className={styles.panel}>
          <div className={styles.pokemonTypes}>
            {types.map(type => (
              <span key={type} style={{ '--chip-color': getTypeColor(type) }} className={styles.typePill}>{formatName(type)}</span>
            ))}
          </div>

          <div className={styles.columns}>
            <div className={styles.column}>
              <h3>About</h3>
              <div className={styles.about}>
                <div className={styles.aboutInfo}>
                  <WeightIcon />
                  <span>{formatWeight(pokemon.weight)}</span>
                  <span className={styles.caption}>Weight</span>
                </div>
                <div className={styles.aboutInfo}>
                  <RulerIcon />
                  <span>{formatHeight(pokemon.height)}</span>
                  <span className={styles.caption}>Height</span>
                </div>
              </div>

              <h3>Base Stats</h3>
              <div className={styles.pokemonStats}>
                {pokemon.stats.map(stat => (
                  <div key={stat.stat.name} className={styles.statRow}>
                    <span className={styles.statName}>{formatStatName(stat.stat.name)}</span>
                    <span className={styles.statValue}>{stat.base_stat}</span>
                    <div
                      className={styles.statBarContainer}
                      role="meter"
                      aria-label={formatStatName(stat.stat.name)}
                      aria-valuemin={0}
                      aria-valuemax={255}
                      aria-valuenow={stat.base_stat}
                    >
                      <div className={styles.statBar} style={{ width: `${calculatePercetage(stat.base_stat)}%` }}></div>
                    </div>
                  </div>
                ))}
                <div className={`${styles.statRow} ${styles.totalRow}`}>
                  <span>TOTAL</span>
                  <span className={styles.statValue}>{total}</span>
                  <span></span>
                </div>
              </div>
            </div>

            <div className={styles.column}>
              <h3>Weaknesses</h3>
              <div className={styles.matchups}>
                {weaknesses.map(({ type, label }) => (
                  <span key={type} className={styles.matchup} style={{ '--chip-color': getTypeColor(type) }}>
                    {formatName(type)}<span className={styles.multiplier}>{label}</span>
                  </span>
                ))}
              </div>

              {resistances.length > 0 && (
                <>
                  <h3>Resistances</h3>
                  <div className={styles.matchups}>
                    {resistances.map(({ type, label }) => (
                      <span key={type} className={styles.matchup} style={{ '--chip-color': getTypeColor(type) }}>
                        {formatName(type)}<span className={styles.multiplier}>{label}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}

              {isEvolutionLoading && <EvolutionSkeleton />}

              {evolution.length > 1 && (
                <Evolution stages={evolution} currentName={pokemon.species.name} onSelect={show} />
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  const typeColor = pokemon ? getTypeColor(pokemon.types[0].type.name) : '#B8B19D';

  // Render the component.
  return (
    <div className={styles.overlay} onClick={close}>
      <article
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pokemon-name"
        aria-busy={loading}
        className={`${styles.dialog} ${isDarkMode ? styles.darkMode : ''}`}
        style={{
          '--type-color': typeColor,
          '--type-track': `rgba(${hexToRgb(typeColor)}, 0.22)`,
          '--type-text': isDarkMode ? typeColor : getReadableTextColor(typeColor),
        }}
        onClick={e => e.stopPropagation()}
      >
        {content}
      </article>
    </div>
  );
}

export default PokemonEntry;
