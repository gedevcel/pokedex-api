// Define colors for different Pokemon types.
export const TYPECOLORS = {
	normal: '#B8B19D',
	fire: '#FF9F6A',
	water: '#6C95D6',
	electric: '#ECD05B',
	grass: '#69D167',
	ice: '#7FDADA',
	fighting: '#C4594B',
	poison: '#8F3E8F',
	ground: '#D9B64E',
	flying: '#9B82E0',
	psychic: '#FF719D',
	bug: '#9FAE5F',
	rock: '#D6B174',
	ghost: '#625462',
	dragon: '#6137E5',
	dark: '#625648',
	steel: '#AFAEBF',
	fairy: '#F297AB',
	stellar: '#00B5FF',
};

// The 18 battle types, in the order used by the type filter.
export const TYPE_NAMES = [
	'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground',
	'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

// Attacking type -> defending types it hits for x2, x0.5 and x0.
const TYPE_CHART = {
	normal: { 2: [], 0.5: ['rock', 'steel'], 0: ['ghost'] },
	fire: { 2: ['grass', 'ice', 'bug', 'steel'], 0.5: ['fire', 'water', 'rock', 'dragon'], 0: [] },
	water: { 2: ['fire', 'ground', 'rock'], 0.5: ['water', 'grass', 'dragon'], 0: [] },
	electric: { 2: ['water', 'flying'], 0.5: ['electric', 'grass', 'dragon'], 0: ['ground'] },
	grass: { 2: ['water', 'ground', 'rock'], 0.5: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'], 0: [] },
	ice: { 2: ['grass', 'ground', 'flying', 'dragon'], 0.5: ['fire', 'water', 'ice', 'steel'], 0: [] },
	fighting: { 2: ['normal', 'ice', 'rock', 'dark', 'steel'], 0.5: ['poison', 'flying', 'psychic', 'bug', 'fairy'], 0: ['ghost'] },
	poison: { 2: ['grass', 'fairy'], 0.5: ['poison', 'ground', 'rock', 'ghost'], 0: ['steel'] },
	ground: { 2: ['fire', 'electric', 'poison', 'rock', 'steel'], 0.5: ['grass', 'bug'], 0: ['flying'] },
	flying: { 2: ['grass', 'fighting', 'bug'], 0.5: ['electric', 'rock', 'steel'], 0: [] },
	psychic: { 2: ['fighting', 'poison'], 0.5: ['psychic', 'steel'], 0: ['dark'] },
	bug: { 2: ['grass', 'psychic', 'dark'], 0.5: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'], 0: [] },
	rock: { 2: ['fire', 'ice', 'flying', 'bug'], 0.5: ['fighting', 'ground', 'steel'], 0: [] },
	ghost: { 2: ['psychic', 'ghost'], 0.5: ['dark'], 0: ['normal'] },
	dragon: { 2: ['dragon'], 0.5: ['steel'], 0: ['fairy'] },
	dark: { 2: ['psychic', 'ghost'], 0.5: ['fighting', 'dark', 'fairy'], 0: [] },
	steel: { 2: ['ice', 'rock', 'fairy'], 0.5: ['fire', 'water', 'electric', 'steel'], 0: [] },
	fairy: { 2: ['fighting', 'dragon', 'dark'], 0.5: ['fire', 'poison', 'steel'], 0: [] },
};

const MULTIPLIER_LABELS = { 4: '×4', 2: '×2', 0.5: '½', 0.25: '¼', 0: '0' };

// Function to get the color of a type by its name.
export const getTypeColor = (typeName) => TYPECOLORS[typeName] || '#B8B19D';

// Function to get background color based on the primary type of a Pokemon.
export const getBackgroundColorByType = (pokemon) => {
	if (!pokemon || !pokemon.types || pokemon.types.length === 0) {
		return 'lightgray';
	}

	const pokemonType = pokemon.types[0].type.name;

	return TYPECOLORS[pokemonType] || 'lightgray';
};

// Function to get background color based on an individual type of a Pokemon.
export const getBackgroundColorByIndividualType = (pokemon, i) => {
	if (!pokemon || !pokemon.types || pokemon.types.length === 0) {
		return 'lightgray';
	}

	let pokemonType = '';
	if (pokemon.types[i]) pokemonType = pokemon.types[i].type.name;

	return TYPECOLORS[pokemonType] || 'lightgray';
};

// Function to get a darker shade of a color, readable as text on a light background.
export const getReadableTextColor = (hex) => {
	const factor = 0.55;
	const value = parseInt(hex.substring(1), 16);
	const r = Math.round(((value >> 16) & 255) * factor);
	const g = Math.round(((value >> 8) & 255) * factor);
	const b = Math.round((value & 255) * factor);
	return `rgb(${r}, ${g}, ${b})`;
};

// Function to pick what the detail modal needs from a loaded Pokemon, small enough for the router state.
export const getPokemonPreview = ({ id, name, types, stats, weight, height, species }) => ({
	id, name, types, stats, weight, height, species,
});

// Function to format name by capitalizing the first letter.
export const formatName = (name) => {
	if (!name) {
		return '';
	}

	return name.charAt(0).toUpperCase() + name.slice(1);
}

// Function to format a hyphenated API name (e.g. "solar-power" => "Solar Power").
export const formatApiName = (name) => {
	if (!name) {
		return '';
	}

	return name.split('-').map(formatName).join(' ');
}

// Function to convert hexadecimal color to RGB format.
export function hexToRgb(hex) {
	const bigint = parseInt(hex.substring(1), 16);
	const r = (bigint >> 16) & 255;
	const g = (bigint >> 8) & 255;
	const b = bigint & 255;
	return `${r}, ${g}, ${b}`;
}

// Function to calculate percentage based on a number.
export function calculatePercetage(number) {
	return (number / 255) * 100;
}

// Function to format the name of a stat.
export const formatStatName = (name) => {
	if (!name) {
		return '';
	}

	switch (name) {
		case 'hp':
			return 'HP';
		case 'attack':
			return 'ATK';
		case 'defense':
			return 'DEF';
		case 'special-attack':
			return 'SATK';
		case 'special-defense':
			return 'SDEF';
		case 'speed':
			return 'SPD';

		default:
			return name.toUpperCase();
	}
}

// Function to format a number (e.g., 1 => 001)
export const formatNumber = (id) => {
	if (!id) {
		return '';
	}

	const numberString = String(id);

	if (numberString.length > 3) {
		return numberString;
	}

	return numberString.padStart(3, '0');
}

// Function to format weight in kilograms.
export const formatWeight = (weight) => {
	if (!weight) {
		return '';
	}

	const formattedWeight = weight / 10 + ' kg';

	return formattedWeight;
}

// Function to format height in meters.
export const formatHeight = (height) => {
	if (!height) {
		return '';
	}

	const formattedHeight = height / 10 + ' m';

	return formattedHeight;
}

// Function to get the numeric id at the end of a PokéAPI resource url.
export const getIdFromUrl = (url) => {
	const match = url && url.match(/\/(\d+)\/?$/);
	return match ? Number(match[1]) : 0;
}

// Function to get the official artwork url of a Pokemon by id.
export const getArtworkUrl = (id) =>
	`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// Function to get the same artwork resized and as WebP (about 10 times lighter), through the wsrv.nl image CDN.
export const getResizedArtworkUrl = (id, width) =>
	`https://wsrv.nl/?url=${encodeURIComponent(getArtworkUrl(id))}&w=${width}&output=webp`;

// Function to get the damage a Pokemon with these types takes from each attacking type.
export const getTypeMatchups = (typeNames) => {
	const weaknesses = [];
	const resistances = [];

	TYPE_NAMES.forEach((attackType) => {
		const chart = TYPE_CHART[attackType];
		const multiplier = typeNames.reduce((total, defendType) => {
			if (chart[2].includes(defendType)) return total * 2;
			if (chart[0.5].includes(defendType)) return total * 0.5;
			if (chart[0].includes(defendType)) return 0;
			return total;
		}, 1);

		if (multiplier > 1) {
			weaknesses.push({ type: attackType, multiplier, label: MULTIPLIER_LABELS[multiplier] });
		} else if (multiplier < 1) {
			resistances.push({ type: attackType, multiplier, label: MULTIPLIER_LABELS[multiplier] });
		}
	});

	weaknesses.sort((a, b) => b.multiplier - a.multiplier);
	resistances.sort((a, b) => a.multiplier - b.multiplier);

	return { weaknesses, resistances };
}

// Function to describe what triggers an evolution (e.g. "Lv 16", "Thunder Stone", "Trade").
const formatEvolutionTrigger = (details) => {
	if (!details) {
		return '';
	}

	if (details.min_level) return `Lv ${details.min_level}`;
	if (details.item) return formatApiName(details.item.name);
	if (details.trigger && details.trigger.name === 'trade') return 'Trade';
	if (details.min_happiness) {
		if (details.time_of_day) return `Friendship (${details.time_of_day})`;
		if (details.known_move_type) return `Friendship (${details.known_move_type.name} move)`;
		return 'Friendship';
	}
	if (details.known_move) return formatApiName(details.known_move.name);

	return '';
}

// Function to flatten an evolution chain into a list of stages, in order.
// Each stage also links to the ones it evolves to, so the first one is the root of the tree.
export const parseEvolutionChain = (chain) => {
	const stages = [];

	const walk = (node) => {
		if (!node) return null;

		// The conditions change between games: prefer the one the API marks as default.
		const defaultDetails = node.evolution_details.find(entry => entry.is_default);
		const stage = {
			name: node.species.name,
			id: getIdFromUrl(node.species.url),
			trigger: formatEvolutionTrigger(defaultDetails) || formatEvolutionTrigger(node.evolution_details[0]),
		};

		stages.push(stage);
		stage.evolvesTo = node.evolves_to.map(walk);

		return stage;
	};

	walk(chain);

	return stages;
}
