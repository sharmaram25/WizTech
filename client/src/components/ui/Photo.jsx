import { prefersStill } from '../../utils/motion';
import { photoProps } from '../../utils/photo';

// Photos that were not there yet fade in. Ones the browser already had just show.
const markPending = (image) => {
  if (image && !image.complete) image.dataset.pending = '';
};

const fadeIn = ({ currentTarget: image }) => {
  if (!('pending' in image.dataset)) return;
  delete image.dataset.pending;
  if (!prefersStill()) image.animate({ opacity: [0, 1] }, { duration: 250, easing: 'ease-out' });
};

// `sizes` tells the browser how wide the photo will be drawn. `priority` is for the one
// photo that should arrive first.
const Photo = ({ src, alt = '', sizes = '100vw', priority = false, slug, className = '' }) =>
  src ? (
    <img
      {...photoProps(src, sizes)}
      alt={alt}
      data-photo={slug}
      loading={priority ? 'eager' : 'lazy'}
      // React 18 passes this through in lower case only.
      fetchpriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      ref={priority ? undefined : markPending}
      onLoad={priority ? undefined : fadeIn}
      draggable={false}
      className={`object-cover ${className}`}
    />
  ) : (
    <div data-photo={slug} className={`bg-wash ${className}`} />
  );

export default Photo;
