import manifest from '../imageManifest.json';

/**
 * Responsive picture. `src` is the path under public/img (for example "civio/board.png").
 * The original file is always the largest srcset entry; smaller WebP copies (made by scripts/make-images.mjs)
 * let each device download only what it needs. Width and height are written from the real file so the page
 * does not jump while pictures load. Pass `priority` for the one picture that is the first thing on screen.
 */
export default function Img({ src, alt = '', priority = false, loading, sizes, ...rest }) {
  if (!src) return <img alt={alt} loading={loading} {...rest} />; // pictures whose source is filled in by a script
  const m = manifest[src];
  if (!m) return <img src={`/img/${src}`} alt={alt} loading={loading} {...rest} />;
  const set = [...m.v.map(([w, url]) => `${url} ${w}w`), `${m.o} ${m.w}w`].join(', ');
  const fallback = m.v.length ? m.v[Math.min(1, m.v.length - 1)][1] : m.o;
  return (
    <img
      src={fallback}
      srcSet={m.v.length ? set : undefined}
      sizes={m.v.length ? sizes || m.s || '100vw' : undefined}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? 'eager' : loading}
      decoding={priority ? undefined : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
}
