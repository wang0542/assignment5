import config from '../portfolio.config.js';
import { SECTIONS } from '../sections.js';
import { SECTION_CONTENT } from './Sections.jsx';

/** 同一个内容的普通网页版：给赶时间的 HR、没有 WebGL 的设备和读屏软件用。 */
export function PlainView({ onBack }) {
  return (
    <main className="plain">
      <header className="plain-head">
        <img className="plain-avatar" src={`${import.meta.env.BASE_URL}images/avatar.jpg`} alt="王国娟的照片" />
        <div>
          <h1>{config.name}</h1>
          <p className="plain-role">{config.role}</p>
          <p className="lead">{config.tagline}</p>
          <div className="actions plain-actions">
            {onBack && (
              <button type="button" className="btn btn-primary" onClick={onBack}>
                返回 3D 房间
              </button>
            )}
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>
              打印 / 存成 PDF
            </button>
          </div>
          {/* 分页版：每个板块一页，仓库根目录的 index01 ~ index05.html */}
          <nav className="plain-pages" aria-label="分页版页面">
            <span>分页版：</span>
            <a href="index01.html">作品集</a>
            <a href="index02.html">影集</a>
            <a href="index03.html">关于我</a>
            <a href="index04.html">简历</a>
            <a href="index05.html">联系我</a>
          </nav>
        </div>
      </header>
      {SECTIONS.map((s) => {
        const Content = SECTION_CONTENT[s.id];
        return (
          <section key={s.id} aria-labelledby={`plain-${s.id}`} className="plain-section">
            <h2 id={`plain-${s.id}`}>{s.label}</h2>
            <Content />
          </section>
        );
      })}
    </main>
  );
}
