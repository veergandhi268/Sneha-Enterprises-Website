import { useEffect, useRef } from 'react';
import { PROJECTS, type ProjectItem } from '@/data/projects';

interface ProjectModalProps {
  readonly project: ProjectItem | null;
  readonly onSelectSlug: (slug: string) => void;
  readonly onClose: () => void;
  readonly showSequenceNav?: boolean;
}

export function ProjectModal({ project, onSelectSlug, onClose, showSequenceNav = true }: ProjectModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const projectIdx = project ? PROJECTS.findIndex((item) => item.slug === project.slug) : -1;
  const total = PROJECTS.length;

  useEffect(() => {
    if (!project) return;
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && showSequenceNav && projectIdx >= 0) {
        const nextProj = PROJECTS[(projectIdx + 1) % total];
        onSelectSlug(nextProj.slug);
      } else if (e.key === 'ArrowLeft' && showSequenceNav && projectIdx > 0) {
        onSelectSlug(PROJECTS[projectIdx - 1].slug);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
    };
  }, [project, projectIdx, total, showSequenceNav, onClose, onSelectSlug]);

  if (!project) {
    return null;
  }

  const prevIdx = projectIdx > 0 ? projectIdx - 1 : -1;
  const nextIdx = projectIdx >= 0 ? (projectIdx + 1) % total : -1;
  const prevProj = prevIdx >= 0 ? PROJECTS[prevIdx] : null;
  const nextProj = nextIdx >= 0 ? PROJECTS[nextIdx] : null;

  return (
    <div
      className="modal-overlay active"
      id="project-modal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-container" ref={containerRef}>
        <button type="button" className="modal-close" aria-label="Close dialog" onClick={onClose}>
          &times;
        </button>
        <div className="modal-body">
          <div className="modal-header">
            {showSequenceNav && projectIdx >= 0 && (
              <div className="modal-seq-badge">
                Project #{projectIdx + 1} of {total}
              </div>
            )}
            <h2 className="modal-title">
              {projectIdx >= 0 ? `#${String(projectIdx + 1).padStart(2, '0')} · ` : ''}
              {project.title}
            </h2>
            <div className="modal-meta">
              <span>
                {project.brandLogo ? (
                  <>
                    <strong>Project by:</strong>{' '}
                    <span className="modal-brand-inline">
                      <img src={project.brandLogo} alt={`${project.client} logo`} decoding="async" />
                      <span>{project.client}</span>
                    </span>
                  </>
                ) : (
                  <>
                    <strong>Client:</strong> {project.client}
                  </>
                )}
              </span>
              <span>
                <strong>Work Delivered:</strong>{' '}
                {project.workDone.map((item) => (
                  <span key={item} className="work-done-pill">
                    {item}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="modal-gallery">
            {project.gallery.map((src, i) => (
              <img
                key={`${project.slug}-${src}`}
                src={src}
                alt={`${project.title} - Showcase ${i + 1}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            ))}
          </div>

          {showSequenceNav && projectIdx >= 0 && nextProj && (
            <div className="modal-seq-nav">
              {prevProj && (
                <button type="button" className="seq-btn seq-btn-prev" onClick={() => onSelectSlug(prevProj.slug)}>
                  <span className="seq-btn-dir">&larr; Previous Project (#{prevIdx + 1})</span>
                  <span className="seq-btn-name">{prevProj.title}</span>
                </button>
              )}

              <span className="seq-progress-badge">
                #{projectIdx + 1} / {total}
              </span>

              <button type="button" className="seq-btn seq-btn-next" onClick={() => onSelectSlug(nextProj.slug)}>
                <span className="seq-btn-dir">
                  {projectIdx < total - 1 ? `Next Project (#${nextIdx + 1}) \u2192` : 'Back to First Project (#1) \u21BB'}
                </span>
                <span className="seq-btn-name">{nextProj.title}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
