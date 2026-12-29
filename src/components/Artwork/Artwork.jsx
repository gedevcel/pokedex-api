import React from 'react';
import { useState } from 'react';
import { getArtworkUrl, getResizedArtworkUrl } from '../../utils/pokemonUtils';

const THUMBNAIL_WIDTH = 240;
const FULL_WIDTH = 475;

// The official artwork of a Pokémon. If the image CDN fails it uses the original, and if there is none, nothing.
// With `full`, the thumbnail (usually cached by the grid) is shown until the big one loads.
// Give it the Pokémon id as key, so its state starts again when the Pokémon changes.
const Artwork = ({ id, full = false, ...imgProps }) => {
  const [failures, setFailures] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  if (failures > 1) return null;

  const thumbnail = getResizedArtworkUrl(id, THUMBNAIL_WIDTH);
  const resized = full ? getResizedArtworkUrl(id, FULL_WIDTH) : thumbnail;

  return (
    <img
      {...imgProps}
      src={failures === 0 ? resized : getArtworkUrl(id)}
      style={full && !isLoaded ? { background: `url("${thumbnail}") center / contain no-repeat` } : undefined}
      onLoad={() => setIsLoaded(true)}
      onError={() => setFailures(count => count + 1)}
    />
  );
};

export default Artwork;
