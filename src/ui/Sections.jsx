import { useEffect, useState } from 'react';
import config from '../portfolio.config.js';

/** 每个板块的内容，3D 里的侧边面板和普通网页共用同一份。 */

function ExternalLink({ href, children, variant = 'ghost' }) {
  if (!href) return null;
  return (
    <a className={`btn btn-${variant}`} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Projects() {
  return (
    <ul className="project-list">
      {config.projects.map((p) => (
        <li key={p.title} className="project">
          {p.image && <img className="project-cover" src={p.image} alt={`${p.title} 作品封面`} loading="lazy" />}
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          {p.tech?.length > 0 && (
            <ul className="chips" aria-label="使用的技术与能力">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <div className="actions">
            <ExternalLink href={p.link} variant="primary">
              打开作品 ↗
            </ExternalLink>
            <ExternalLink href={p.repo}>查看代码</ExternalLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Gallery() {
  const photos = config.gallery.photos;
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, photos.length]);

  return (
    <>
      <p className="lead">{config.gallery.intro}</p>
      <p className="gallery-count">共 {photos.length} 张 · 点开可放大，左右键翻看</p>
      <div className="gallery-grid">
        {photos.map((src, i) => (
          <button key={src} type="button" className="gallery-item" onClick={() => setActive(i)} aria-label={`放大第 ${i + 1} 张照片`}>
            <img src={src} alt={`照片 ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="照片放大预览" onClick={() => setActive(null)}>
          <button type="button" className="lightbox-close" onClick={() => setActive(null)} aria-label="关闭">
            ×
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active - 1 + photos.length) % photos.length);
            }}
            aria-label="上一张"
          >
            ‹
          </button>
          <img src={photos[active]} alt={`照片 ${active + 1}`} onClick={(e) => e.stopPropagation()} />
          <button
            type="button"
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active + 1) % photos.length);
            }}
            aria-label="下一张"
          >
            ›
          </button>
          <p className="lightbox-count" onClick={(e) => e.stopPropagation()}>
            {active + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}

export function About() {
  return (
    <>
      <div className="about-card">
        <img className="about-avatar" src={`${import.meta.env.BASE_URL}images/avatar.jpg`} alt="王国娟的照片" />
        <div>
          <p className="about-name">{config.name}</p>
          <p className="about-sub">{config.role}</p>
        </div>
      </div>
      <p className="lead">{config.about}</p>
      <p className="about-cat-note">房间里那只坐着的灰蓝色猫，是我家的。点它能打开这一页。</p>
      <h3 className="subhead">能力标签</h3>
      <ul className="chips">
        {config.skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </>
  );
}

export function Resume() {
  const inPlain = new URLSearchParams(window.location.search).get('view') === 'plain';
  return (
    <>
      <ul className="timeline">
        {config.resume.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="actions">
        {!inPlain && (
          <a className="btn btn-primary" href="?view=plain" target="_blank" rel="noopener noreferrer">
            查看简洁版
          </a>
        )}
        {config.resume.url && (
          <ExternalLink href={config.resume.url} variant="primary">
            下载简历（PDF）
          </ExternalLink>
        )}
      </div>
    </>
  );
}

export function Contact() {
  const { email, github, linkedin, x } = config.contact;
  const links = [
    email && { label: '邮箱', value: email, href: `mailto:${email}` },
    github && { label: 'GitHub', value: github.replace(/^https?:\/\/(www\.)?/, ''), href: github },
    linkedin && { label: 'LinkedIn', value: linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: linkedin },
    x && { label: 'X', value: x.replace(/^https?:\/\/(www\.)?/, ''), href: x },
  ].filter(Boolean);
  return (
    <>
      <p className="lead">有岗位、项目或只是想聊聊？欢迎联系我。</p>
      <ul className="contact-list">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
              <span className="contact-label">{l.label}</span>
              <span className="contact-value">{l.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export const SECTION_CONTENT = {
  projects: Projects,
  gallery: Gallery,
  about: About,
  resume: Resume,
  contact: Contact,
};
