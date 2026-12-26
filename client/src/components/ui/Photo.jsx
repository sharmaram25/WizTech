import { photoProps } from '../../utils/photo';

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
      draggable={false}
      className={`object-cover ${className}`}
    />
  ) : (
    <div data-photo={slug} className={`bg-wash ${className}`} />
  );

export default Photo;
