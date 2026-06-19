import { useState } from 'react';
import '../styles/InfoModal.css';

export default function InfoModal({ buildingId, data, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <ModalHeader buildingId={buildingId} onClose={onClose} />
        <div className="modal-body">
          {buildingId === 'about' && <AboutContent main={data.main} />}
          {buildingId === 'experience' && <ListContent items={data.work} type="work" />}
          {buildingId === 'education' && <ListContent items={data.education} type="education" />}
          {buildingId === 'certifications' && <ListContent items={data.certifications} type="cert" />}
          {buildingId === 'projects' && <ProjectsContent projects={data.projects} />}
          {buildingId === 'skills' && <SkillsContent skills={data.skills} />}
          {buildingId === 'testimonials' && <TestimonialsContent items={data.testimonials} />}
          {buildingId === 'contact' && <ContactContent main={data.main} />}
        </div>
      </div>
    </div>
  );
}

const TITLES = {
  about: { icon: '🏡', title: 'About Me' },
  experience: { icon: '🏢', title: 'Work Experience' },
  education: { icon: '🏫', title: 'Education' },
  certifications: { icon: '📜', title: 'Certifications' },
  projects: { icon: '⚒️', title: 'Projects' },
  skills: { icon: '⭐', title: 'Skills' },
  testimonials: { icon: '💬', title: 'What They Say' },
  contact: { icon: '📬', title: 'Contact' },
};

function ModalHeader({ buildingId, onClose }) {
  const { icon, title } = TITLES[buildingId] || {};
  return (
    <div className="modal-header">
      <div className="modal-title">
        <span className="modal-icon">{icon}</span>
        <span>{title}</span>
      </div>
      <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
    </div>
  );
}

function AboutContent({ main }) {
  return (
    <div className="about-card">
      <div className="about-portrait">
        <Avatar size={140} />
        <div className="about-name">
          <div className="name-eyebrow">~ Meet ~</div>
          <div className="name-big">{main.name}</div>
          <div className="name-role">{main.description}</div>
          <div className="name-loc">📍 {main.address.city}, {main.address.country}</div>
        </div>
      </div>

      <div className="about-bios">
        {main.bios.map((b, i) => (
          <p key={i} className="about-para">{b}</p>
        ))}
      </div>
    </div>
  );
}

function ListContent({ items, type }) {
  return (
    <div className="list-content">
      {items.map((item, i) => (
        <article key={i} className="list-card">
          <header className="list-card-head">
            <div>
              <div className="list-card-title">
                {type === 'work' && item.title}
                {type === 'education' && item.degree}
                {type === 'cert' && item.title}
              </div>
              <div className="list-card-sub">
                {type === 'work' && item.company}
                {type === 'education' && item.school}
                {type === 'cert' && item.issuer}
              </div>
            </div>
            <div className="list-card-date">
              {type === 'work' && item.years}
              {type === 'education' && `Class of ${item.graduated}`}
              {type === 'cert' && item.date}
            </div>
          </header>

          {item.descriptions && (
            <ul className="list-card-desc">
              {item.descriptions.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          )}
          {item.description && (
            <p className="list-card-desc-text">{item.description}</p>
          )}

          {item.skills && item.skills.length > 0 && (
            <div className="list-card-skills">
              {item.skills.map((s, j) => (
                <span key={j} className="skill-chip">{s}</span>
              ))}
            </div>
          )}

          {item.website && (
            <a className="list-card-link" href={item.website} target="_blank" rel="noopener noreferrer">
              🔗 Visit site
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function ProjectsContent({ projects }) {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <div className="projects-layout">
      <aside className="projects-list">
        <div className="projects-list-head">Quest Log</div>
        {projects.map((p, i) => (
          <button
            key={i}
            className={`project-item ${i === selected ? 'active' : ''}`}
            onClick={() => setSelected(i)}
          >
            <span className="project-bullet">▸</span>
            <span>{p.title}</span>
          </button>
        ))}
      </aside>

      <section className="project-detail">
        <h2 className="project-title">{project.title}</h2>
        <p className="project-desc">{project.description}</p>

        <div className="project-tech">
          <div className="project-tech-label">Tech Used:</div>
          <div className="project-tech-chips">
            {project.technology.map((t, j) => (
              <span key={j} className="skill-chip">{t}</span>
            ))}
          </div>
        </div>

        {project.url && (
          <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
            🔗 Open project
          </a>
        )}
      </section>
    </div>
  );
}

function SkillsContent({ skills }) {
  return (
    <div className="skills-grid">
      {skills.map((s, i) => (
        <div key={i} className="skill-row">
          <div className="skill-row-head">
            <span className="skill-name">{s.name}</span>
            <span className="skill-pct">Lv. {Math.round(s.level / 10)}</span>
          </div>
          <div className="skill-bar">
            <div className="skill-bar-fill" style={{ width: `${s.level}%` }}>
              {Array.from({ length: 10 }).map((_, j) => (
                <span key={j} className="skill-pip" />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TestimonialsContent({ items }) {
  return (
    <div className="testimonials-grid">
      {items.map((t, i) => (
        <article key={i} className="testimonial-card">
          <div className="testimonial-bubble">
            <p className="testimonial-quote">"{t.quote}"</p>
          </div>
          <div className="testimonial-author">
            <div className="testimonial-name">{t.name}</div>
            <div className="testimonial-role">{t.role}</div>
          </div>
        </article>
      ))}
    </div>
  );
}

function ContactContent({ main }) {
  return (
    <div className="contact-content">
      <div className="contact-letter">
        <p className="contact-greeting">Dear Visitor,</p>
        <p className="contact-body">
          Thanks for exploring the town. If you want to chat about a project, a role, or just
          say hi, the mail goes through. I usually reply within a day or two.
        </p>
        <p className="contact-sig">~ {main.name}</p>
      </div>

      <div className="contact-grid">
        <div className="contact-item">
          <div className="contact-label">📧 Email</div>
          <a href={`mailto:${main.email}`} className="contact-value">{main.email}</a>
        </div>
        <div className="contact-item">
          <div className="contact-label">📱 Phone</div>
          <div className="contact-value">{main.phone}</div>
        </div>
        <div className="contact-item">
          <div className="contact-label">📍 Location</div>
          <div className="contact-value">{main.address.city}, {main.address.country}</div>
        </div>
      </div>

      <div className="contact-socials">
        {main.social.map((s, i) => (
          <a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social"
          >
            {s.icon === 'github' && '🐙'}
            {s.icon === 'linkedin' && '💼'}
            {s.icon === 'behance' && '🎨'}
            {s.icon === 'email' && '✉️'}
            <span>{s.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function Avatar({ size = 100 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" className="avatar-svg">
      <rect x="0" y="0" width="16" height="16" fill="#b8d8e8" />
      <rect x="3" y="1" width="10" height="4" fill="#1a1a1a" />
      <rect x="2" y="2" width="1" height="5" fill="#1a1a1a" />
      <rect x="13" y="2" width="1" height="5" fill="#1a1a1a" />
      <rect x="4" y="3" width="8" height="5" fill="#f4c8a0" />
      <rect x="4" y="3" width="8" height="2" fill="#1a1a1a" />
      <rect x="5" y="4" width="2" height="1" fill="#1a1a1a" />
      <rect x="9" y="4" width="2" height="1" fill="#1a1a1a" />
      <rect x="4" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="9" y="5" width="3" height="2" fill="#2c2c2c" />
      <rect x="7" y="5" width="2" height="1" fill="#2c2c2c" />
      <rect x="5" y="6" width="1" height="1" fill="#b8d8e8" />
      <rect x="10" y="6" width="1" height="1" fill="#b8d8e8" />
      <rect x="7" y="8" width="2" height="1" fill="#a0522d" />
      <rect x="6" y="9" width="4" height="1" fill="#f4c8a0" />
      <rect x="3" y="10" width="10" height="6" fill="#1a1a1a" />
      <rect x="2" y="11" width="1" height="5" fill="#1a1a1a" />
      <rect x="13" y="11" width="1" height="5" fill="#1a1a1a" />
      <rect x="4" y="10" width="8" height="1" fill="#2c2c2c" />
      <rect x="2" y="14" width="2" height="1" fill="#f4c8a0" />
      <rect x="12" y="14" width="2" height="1" fill="#f4c8a0" />
    </svg>
  );
}
