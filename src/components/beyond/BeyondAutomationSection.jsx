import React from 'react';
import { SETTLED_BEYOND_ARCS } from './orbitalGeometry';
import './BeyondAutomationSection.css';

/**
 * Shared "Beyond Automation" Brand-Introduction Section.
 * Identical copy, typography, light atmospheric palette, and asymmetrical circular
 * composition across both transition explorations.
 */
export default function BeyondAutomationSection({
  sectionRef,
  svgRef,
  arcRefs,
  arcExitRefs,
  eyebrowRef,
  headlineRef,
  supportingRef,
  orbitalExitRef,
  contentExitRef,
  atmosphereRef,
  scatterWordRefs,
  scatterRestRefs,
  idleMotion = true,
  hideCanvas = false,
  className = '',
  id = 'beyond-automation',
}) {
  const setWordRef = (key) => (el) => {
    if (scatterWordRefs?.current) {
      scatterWordRefs.current[key] = el;
    }
  };

  const setRestRef = (index) => (el) => {
    if (scatterRestRefs?.current) {
      scatterRestRefs.current[index] = el;
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`beyond-section ${idleMotion ? 'beyond-section--idle' : ''} ${className}`.trim()}
      aria-labelledby="beyond-automation-heading"
    >
      {/* Subtle warm-white & lavender-white continuous atmosphere */}
      <div ref={atmosphereRef} className="beyond-atmosphere" aria-hidden="true">
        <div className="beyond-aura beyond-aura--primary" />
        <div className="beyond-aura beyond-aura--secondary" />
      </div>

      {/* Centered Circular Composition + Editorial Statement */}
      <div className="beyond-stage">
        {!hideCanvas && (
          <div ref={orbitalExitRef} className="beyond-orbital-exit" aria-hidden="true">
            <svg
              ref={svgRef}
              className="beyond-orbital-svg"
              viewBox="0 0 800 800"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {SETTLED_BEYOND_ARCS.map((arc, index) => (
                <g
                  key={arc.id}
                  ref={(el) => {
                    if (arcExitRefs?.current) {
                      arcExitRefs.current[index] = el;
                    }
                  }}
                  className="beyond-arc-exit"
                >
                  <g
                    className={`beyond-arc-group beyond-arc-group--${arc.role}`}
                    style={{
                      '--drift-deg': `${arc.driftDeg}deg`,
                      '--drift-duration': `${arc.driftDuration}s`,
                    }}
                  >
                    <path
                      ref={(el) => {
                        if (arcRefs?.current) {
                          arcRefs.current[index] = el;
                        }
                      }}
                      className="beyond-arc-path"
                      data-arc-role={arc.role}
                      d={arc.d}
                      stroke={arc.stroke}
                      strokeWidth={arc.strokeWidth}
                      strokeOpacity={arc.opacity}
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              ))}
            </svg>
          </div>
        )}

        <div ref={contentExitRef} className="beyond-content-exit">
          <div className="beyond-content">
            <p ref={eyebrowRef} className="beyond-eyebrow">
              <span ref={setRestRef(0)} className="beyond-rest">
                BEYOND
              </span>{' '}
              <span ref={setWordRef('automation')} className="beyond-word">
                AUTOMATION
              </span>
            </p>

            <h2 ref={headlineRef} id="beyond-automation-heading" className="beyond-headline">
              <span className="beyond-headline-line">
                <span ref={setWordRef('intelligence')} className="beyond-word">
                  Intelligence,
                </span>{' '}
                <span ref={setWordRef('connected')} className="beyond-word">
                  connected
                </span>
              </span>
              <span className="beyond-headline-line">
                <span ref={setRestRef(1)} className="beyond-rest">
                  to everything.
                </span>
              </span>
            </h2>

            <p ref={supportingRef} className="beyond-supporting">
              <span ref={setRestRef(2)} className="beyond-rest">
                We bring AI, people and business{' '}
              </span>
              <span ref={setWordRef('systems')} className="beyond-word">
                systems
              </span>
              <span ref={setRestRef(3)} className="beyond-rest">
                {' '}
                together to simplify operations, connect{' '}
              </span>
              <span ref={setWordRef('workflows')} className="beyond-word">
                workflows
              </span>
              <span ref={setRestRef(4)} className="beyond-rest">
                {' '}
                and create smarter ways of working.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
