import config from '../portfolio.config.js';
import { SECTIONS } from '../sections.js';
import { usePortfolio } from '../state.jsx';

/** Name in the corner, plus a button bar that opens each section without touching the 3D scene. */
export function Hud({ onPlainView }) {
  const { selected, setSelected } = usePortfolio();
  return (
    <>
      <header className={`brand ${selected ? 'is-dim' : ''}`}>
        <h1>{config.name}</h1>
        <p>{config.role}</p>
      </header>

      <button type="button" className={`btn btn-ghost plain-toggle ${selected ? 'is-dim' : ''}`} onClick={onPlainView}>
        简洁版 · HR 专用
      </button>

      <nav className={`dock ${selected ? 'is-dim' : ''}`} aria-label="板块导航">
        <p className="hint" aria-hidden="true">
          点击房间里的物品，或用下面的按钮
        </p>
        <ul>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={selected === s.id}
                onClick={() => setSelected(selected === s.id ? null : s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
