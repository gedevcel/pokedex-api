import React from 'react';
import styles from './PokemonEntry.module.css';
import WeightIcon from '../Icons/WeightIcon.jsx';
import RulerIcon from '../Icons/RulerIcon.jsx';
import BackgroundPokeball from '../../assets/icons/pokeball-card-bg.png';
import { formatStatName } from '../../utils/pokemonUtils';

const STAT_NAMES = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];

// A pulsing grey block standing in for content.
const Bone = ({ width, height, radius = 8 }) => (
  <span className={styles.bone} style={{ width, height, borderRadius: radius }} />
);

const PillBones = ({ widths }) => (
  <div className={styles.matchups}>
    {widths.map((width, i) => <Bone key={i} width={width} height={24} radius={20} />)}
  </div>
);

// The evolution section while its chain loads.
export const EvolutionSkeleton = () => (
  <>
    <h3>Evolution</h3>
    <div className={`${styles.evolution} ${styles.evolutionSkeleton}`} aria-hidden="true">
      {[0, 1, 2].map(i => (
        <div key={i} className={styles.evolutionBone}>
          <Bone width={64} height={64} radius={32} />
          <Bone width={56} height={12} />
        </div>
      ))}
    </div>
  </>
);

// The whole modal while nothing is known yet, laid out like the real one so its size barely changes.
const PokemonEntrySkeleton = ({ closeButton }) => (
  <>
    <div className={styles.hero}>
      <div className={styles.heroBackground}>
        <img className={styles.backgroundPokeball} src={BackgroundPokeball} alt="" />
      </div>
      <div className={styles.heroTop}>
        <h2 id="pokemon-name" className={styles.pokemonName}>Loading…</h2>
        <div className={styles.heroActions}>{closeButton}</div>
      </div>
    </div>

    <div className={styles.panel} aria-hidden="true">
      <div className={styles.pokemonTypes}>
        <Bone width={74} height={26} radius={20} />
        <Bone width={74} height={26} radius={20} />
      </div>

      <div className={styles.columns}>
        <div className={styles.column}>
          <h3>About</h3>
          <div className={styles.about}>
            <div className={styles.aboutInfo}>
              <WeightIcon />
              <Bone width={60} height={16} />
              <span className={styles.caption}>Weight</span>
            </div>
            <div className={styles.aboutInfo}>
              <RulerIcon />
              <Bone width={60} height={16} />
              <span className={styles.caption}>Height</span>
            </div>
          </div>

          <h3>Base Stats</h3>
          <div className={styles.pokemonStats}>
            {STAT_NAMES.map(stat => (
              <div key={stat} className={styles.statRow}>
                <span className={styles.statName}>{formatStatName(stat)}</span>
                <Bone width={34} height={16} />
                <div className={styles.statBarContainer}></div>
              </div>
            ))}
            <div className={`${styles.statRow} ${styles.totalRow}`}>
              <span>TOTAL</span>
              <Bone width={34} height={16} />
              <span></span>
            </div>
          </div>
        </div>

        <div className={styles.column}>
          <h3>Weaknesses</h3>
          <PillBones widths={[82, 90, 98]} />
          <h3>Resistances</h3>
          <PillBones widths={[92, 82, 70, 72, 94, 80]} />
          <EvolutionSkeleton />
        </div>
      </div>
    </div>
  </>
);

export default PokemonEntrySkeleton;
