import React from 'react';
import './OurApproachSection.css';

const APPROACH_STAGES = [
  {
    number: '01',
    title: 'IDENTIFY',
    description:
      'Understand business challenges, repetitive tasks and opportunities for automation.',
  },
  {
    number: '02',
    title: 'DESIGN',
    description:
      'Plan intelligent solutions around the actual needs and operations of the business.',
  },
  {
    number: '03',
    title: 'INTEGRATE',
    description:
      'Connect AI, workflows and existing business systems into a unified working solution.',
  },
  {
    number: '04',
    title: 'ADVANCE',
    description:
      'Refine, improve and expand automation as the business evolves.',
  },
];

export default function OurApproachSection({
  sectionRef,
  eyebrowRef,
  headingRef,
  linePathRefs,
  stageTitleRefs,
  stageDescriptionRefs,
}) {
  return (
    <section
      ref={sectionRef}
      id="our-approach"
      className="approach-section"
      aria-labelledby="approach-heading"
    >
      <div className="approach-inner">
        <header className="approach-header">
          <p ref={eyebrowRef} className="approach-eyebrow">
            OUR APPROACH
          </p>
          <h2 id="approach-heading" className="approach-heading">
            <span className="approach-heading-clip">
              <span ref={headingRef} className="approach-heading-inner">
                From complexity to clarity.
              </span>
            </span>
          </h2>
        </header>

        <div className="approach-journey">
          <svg
            className="approach-connector approach-connector--desktop"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={(element) => {
                if (linePathRefs?.current) linePathRefs.current[0] = element;
              }}
              d="M 28 352 C 150 352 176 326 296 326 C 414 326 452 356 586 356 C 722 356 758 326 884 326 C 1005 326 1045 352 1172 352"
            />
          </svg>
          <svg
            className="approach-connector approach-connector--mobile"
            viewBox="0 0 64 1000"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={(element) => {
                if (linePathRefs?.current) linePathRefs.current[1] = element;
              }}
              d="M 28 12 C 28 112 44 132 44 250 C 44 366 28 382 28 500 C 28 620 44 638 44 750 C 44 866 28 884 28 988"
            />
          </svg>

          <ol className="approach-stages">
            {APPROACH_STAGES.map(({ number, title, description }, index) => (
              <li
                key={number}
                className={`approach-stage approach-stage--${index + 1}`}
              >
                <h3
                  ref={(element) => {
                    if (stageTitleRefs?.current) {
                      stageTitleRefs.current[index] = element;
                    }
                  }}
                  className="approach-stage-title"
                  aria-label={`${number} — ${title}`}
                >
                  <span className="approach-stage-number" aria-hidden="true">
                    {number}
                    <span className="approach-stage-dash">—</span>
                  </span>
                  <span className="approach-stage-name" aria-hidden="true">
                    {title}
                  </span>
                </h3>
                <p
                  ref={(element) => {
                    if (stageDescriptionRefs?.current) {
                      stageDescriptionRefs.current[index] = element;
                    }
                  }}
                  className="approach-stage-description"
                >
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
