import React from 'react';
import styles from './PokemonEntry.module.css';
import Artwork from '../Artwork/Artwork.jsx';
import { formatName } from '../../utils/pokemonUtils';

// With more branches than this (Eevee), they go in a grid instead of a tree.
const MAX_TREE_BRANCHES = 3;

const Trigger = ({ text }) => (
  <span className={styles.evolutionTrigger} aria-hidden="true">
    {text && <span>{text}</span>}
    <span>→</span>
  </span>
);

const Stage = ({ stage, currentName, onSelect }) => {
  const isCurrent = stage.name === currentName;

  return (
    <button
      type="button"
      className={`${styles.evolutionButton} ${isCurrent ? styles.evolutionCurrent : ''}`}
      onClick={() => onSelect(stage.name)}
      aria-current={isCurrent ? 'true' : undefined}
    >
      <Artwork key={stage.id} id={stage.id} alt="" loading="lazy" />
      <span>{formatName(stage.name)}</span>
    </button>
  );
};

// A stage followed by everything it evolves to, one branch below the other.
const Tree = ({ stage, ...stageProps }) => (
  <div className={styles.evolutionTree}>
    <Stage stage={stage} {...stageProps} />
    {stage.evolvesTo.length > 0 && (
      <ul className={`${styles.evolutionBranches} ${stage.evolvesTo.length > 1 ? styles.evolutionFork : ''}`}>
        {stage.evolvesTo.map(next => (
          <li key={next.name} className={styles.evolutionBranch}>
            <Trigger text={next.trigger} />
            <Tree stage={next} {...stageProps} />
          </li>
        ))}
      </ul>
    )}
  </div>
);

// The base stage on top and all its evolutions below, each with its condition.
const Grid = ({ stage, ...stageProps }) => (
  <div className={styles.evolutionGrid}>
    <Stage stage={stage} {...stageProps} />
    <span className={styles.evolutionDown} aria-hidden="true">↓</span>
    <ul className={styles.evolutionGridItems}>
      {stage.evolvesTo.map(next => (
        <li key={next.name} className={styles.evolutionGridItem}>
          <Stage stage={next} {...stageProps} />
          <span className={styles.caption}>{next.trigger}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Evolution = ({ stages, currentName, onSelect }) => {
  const stageProps = { currentName, onSelect };
  const root = stages[0];
  const hasBranches = stages.some(stage => stage.evolvesTo.length > 1);
  let content;

  if (!hasBranches) {
    content = (
      <ol className={styles.evolution}>
        {stages.map((stage, index) => (
          <li key={stage.name} className={styles.evolutionStage}>
            {index > 0 && <Trigger text={stage.trigger} />}
            <Stage stage={stage} {...stageProps} />
          </li>
        ))}
      </ol>
    );
  } else if (root.evolvesTo.length > MAX_TREE_BRANCHES) {
    content = <Grid stage={root} {...stageProps} />;
  } else {
    content = <Tree stage={root} {...stageProps} />;
  }

  return (
    <>
      <h3>Evolution</h3>
      {content}
    </>
  );
};

export default Evolution;
