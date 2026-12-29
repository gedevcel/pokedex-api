import React from 'react';
import styles from './PokemonCard.module.css';
import PokeBall from '../../assets/icons/pokeball-card-bg.png'
import Artwork from '../Artwork/Artwork.jsx';
import { memo, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DarkModeContext } from '../../App';
import { getTypeColor, formatName, formatNumber, getPokemonPreview } from '../../utils/pokemonUtils';
import { usePokemonData } from '../../hooks/useFetchSinglePokemonData';

// Placeholder card while the list loads.
export const PokemonCardSkeleton = () => (
	<div className={`${styles.pokemonCard} ${styles.skeleton}`} aria-hidden="true" />
);

const PokemonCard = ({ pokemon }) => {
	const { id, name, types, url } = pokemon;
	// The card is drawn from the list; the full data is only passed on to the detail modal.
	const { pokemonData } = usePokemonData(url);
	const navigate = useNavigate();
	// Accessing the DarkModeContext to determine if dark mode is enabled.
	const { isDarkMode } = useContext(DarkModeContext);

	// Open the detail modal; the route keeps it linkable and the back button closes it.
	// The loaded data goes along, so the modal shows it without waiting.
	const handleShowPokemon = () => {
		const preview = pokemonData ? getPokemonPreview(pokemonData) : null;
		navigate(`/pokemon/${name}`, { state: { fromGrid: true, preview } });
	}

	// Render the component.
	return (
		<button
			type="button"
			onClick={handleShowPokemon}
			style={isDarkMode ? undefined : { backgroundColor: getTypeColor(types[0]) }}
			className={`${styles.pokemonCard} ${isDarkMode ? styles.pokemonCardDarkMode : ''}`}
			aria-label={`${formatName(name)}, number ${id}`}
		>
			<img className={styles.pokemonBackground} src={PokeBall} alt="" />
			<span className={styles.pokemonDetails}>
				<span>
					<span className={styles.pokemonId}>#{formatNumber(id)}</span>
					<span className={styles.pokemonName}>{formatName(name)}</span>
				</span>
				<span className={styles.pokemonTypes}>
					{types.map(type => (
						<span key={type} className={styles.pokemonType} style={{ '--type-color': getTypeColor(type) }}>{formatName(type)}</span>
					))}
				</span>
			</span>
			<Artwork id={id} className={styles.pokemonImageSprite} alt="" loading="lazy" />
		</button>
	);
}

export default memo(PokemonCard);
