import ReactTestRenderer, { act } from 'react-test-renderer';
import { useSlideshow } from '../src/hooks/useSlideshow';

function Slideshow({ photoCount, isRunning }) {
  return useSlideshow(photoCount, isRunning);
}

function wait(seconds) {
  act(() => jest.advanceTimersByTime(seconds * 1000));
}

test('moves every second, goes back to the start, and stops when paused', () => {
  let screen;
  act(() => {
    screen = ReactTestRenderer.create(<Slideshow photoCount={3} isRunning />);
  });
  expect(screen.toJSON()).toBe('0');

  wait(2);
  expect(screen.toJSON()).toBe('2');

  wait(1);
  expect(screen.toJSON()).toBe('0');

  act(() => screen.update(<Slideshow photoCount={3} isRunning={false} />));
  wait(5);
  expect(screen.toJSON()).toBe('0');
});