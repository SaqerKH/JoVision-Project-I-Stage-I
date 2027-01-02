import { useEffect, useState } from 'react';
import { SLIDESHOW_INTERVAL_MS } from '../constants/config';

export function useSlideshow(photoCount, isRunning) {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (!isRunning || photoCount < 2) {
      return;
    }

    const timer = setInterval(() => {
      setPosition(current => (current + 1) % photoCount);
    }, SLIDESHOW_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [photoCount, isRunning]);

  return position < photoCount ? position : 0;
}