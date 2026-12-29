import { useState, useEffect } from "react";

export function usePokemonData(url) {
	const [ pokemonData, setData ] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		// Low priority: the card is already drawn, this only makes its detail open instantly.
		fetch(url, { signal: controller.signal, priority: 'low' })
			.then((response) => response.json())
			.then((data) => setData(data))
			.catch((error) => {
				if (error.name !== 'AbortError') console.error('Error fetching data:', error);
			});

		return () => controller.abort();
	}, [url]);

	return { pokemonData };
}
