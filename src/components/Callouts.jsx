import Img from './Img.jsx';

// Design-decision notes and arrows that sit beside the screens on the Framer page.
// On wide screens (≥1400px) each one is placed beside its screens; on narrower
// screens the arrows are hidden and the notes become a tidy row under the screens.
// `l`/`t` are pixel offsets from the left edge of the 960px text column / the top of the screens.
export default function Callouts({ folder, items, space = 0, height }) {
  return (
    <div className="cn-set" style={{ '--sh': `${height}px`, '--cx': `${space}px` }}>
      {items.map((it) => (
        <Img
          key={it.id + it.l + it.t}
          className={it.alt ? 'cn' : 'cn cn-arrow'}
          src={`${folder}/${it.id}.png`}
          alt={it.alt || ''}
          aria-hidden={it.alt ? undefined : 'true'}
          loading="lazy"
          sizes="(min-width: 1400px) 400px, 230px"
          style={{ '--l': `${it.l}px`, '--t': `${it.t}px`, '--w': `${it.w}px` }}
        />
      ))}
    </div>
  );
}
