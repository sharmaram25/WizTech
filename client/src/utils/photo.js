const UNSPLASH = /^https:\/\/images\.unsplash\.com\//;

const resized = (src, width) => {
  const url = new URL(src);
  url.searchParams.set('w', width);
  url.searchParams.set('q', 60);
  return url.href;
};

// How wide the big photo on the home page is drawn.
export const STAGE_SIZES = '(min-width: 1024px) 66vw, 100vw';

const WIDTHS = [240, 480, 800, 1200];

// Lets the browser pick the smallest photo that is sharp enough. Photos hosted elsewhere
// are used as they are.
export const photoProps = (src, sizes) =>
  UNSPLASH.test(src)
    ? { src: resized(src, 800), srcSet: WIDTHS.map((width) => `${resized(src, width)} ${width}w`).join(', '), sizes }
    : { src };
