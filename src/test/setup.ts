import '@testing-library/jest-dom';

// jsdom does not implement canvas; provide a no-op getContext so animation components don't throw
const noop = () => {};
const mockCtx = {
  clearRect: noop,
  fillRect: noop,
  save: noop,
  restore: noop,
  translate: noop,
  rotate: noop,
  fillStyle: '',
  beginPath: noop,
  moveTo: noop,
  lineTo: noop,
  stroke: noop,
  strokeStyle: '',
  lineWidth: 0,
  lineCap: '',
  lineJoin: '',
};
(HTMLCanvasElement.prototype as unknown as { getContext: () => unknown }).getContext =
  function () {
    return mockCtx;
  };
