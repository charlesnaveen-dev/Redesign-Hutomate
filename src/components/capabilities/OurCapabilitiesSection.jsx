import React, { useState } from 'react';
import './OurCapabilitiesSection.css';

const CAPABILITIES = [
  {
    title: 'Business Process & Workflow Automation',
    description:
      'Automate recurring business processes such as data entry, task routing, internal notifications, approvals, follow-ups, and handoffs between teams.',
  },
  {
    title: 'AI-Powered Business Solutions',
    description:
      'Apply AI where it adds practical value — for information handling, document and data workflows, knowledge assistance, classification, and other repeatable business tasks.',
  },
  {
    title: 'Customer Communication Automation',
    description:
      'Support faster and more consistent customer interactions through automated responses, enquiry capture, lead routing, follow-ups, and communication workflows. Voice AI agents can support these workflows as a specialised solution.',
  },
  {
    title: 'Appointment & Booking Automation',
    description:
      'Streamline appointment requests, booking confirmations, reminders, rescheduling flows, and the information your team needs before a customer arrives.',
  },
  {
    title: 'System Integration & Data Flow',
    description:
      'Connect the tools your business already uses so information can move between platforms with less manual copying, fewer gaps, and clearer handoffs.',
  },
  {
    title: 'Custom Software & Internal Tools',
    description:
      'Build tailored applications, dashboards, and operational tools when off-the-shelf software does not properly support your process.',
  },
];

export default function OurCapabilitiesSection({
  sectionRef,
  eyebrowRef,
  headingRef,
  supportingRef,
  itemTextRefs,
  itemRuleRefs,
  onDescriptionTransitionEnd,
  className = '',
  id = 'our-capabilities',
}) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`capabilities-section ${className}`.trim()}
      aria-labelledby="capabilities-heading"
    >
      <div className="capabilities-inner">
        <header className="capabilities-header">
          <div className="capabilities-reveal-clip">
            <p ref={eyebrowRef} className="capabilities-eyebrow">
              OUR CAPABILITIES
            </p>
          </div>

          <h2 id="capabilities-heading" className="capabilities-heading">
            <span className="capabilities-heading-clip">
              <span ref={headingRef} className="capabilities-heading-inner">
                Automation built around real business needs.
              </span>
            </span>
          </h2>
          <div className="capabilities-supporting-clip">
            <p ref={supportingRef} className="capabilities-supporting">
              From individual tasks to connected end-to-end workflows, Hutomate
              builds solutions that help teams work with greater speed, clarity,
              and consistency.
            </p>
          </div>
        </header>

        <ul className="capabilities-list" aria-label="Our capabilities">
          {CAPABILITIES.map(({ title, description }, index) => {
            const isExpanded = expandedIndex === index;
            const titleId = `capability-title-${index + 1}`;
            const descriptionId = `capability-description-${index + 1}`;

            return (
              <li key={title} className="capability-row">
                <span
                  ref={(el) => {
                    if (itemRuleRefs?.current) {
                      itemRuleRefs.current[index] = el;
                    }
                  }}
                  className="capability-rule"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  className="capability-toggle"
                  aria-expanded={isExpanded}
                  aria-controls={descriptionId}
                  aria-labelledby={titleId}
                  onClick={() =>
                    setExpandedIndex(isExpanded ? null : index)
                  }
                >
                  <span className="capability-title-clip">
                    <span
                      id={titleId}
                      ref={(el) => {
                        if (itemTextRefs?.current) {
                          itemTextRefs.current[index] = el;
                        }
                      }}
                      className="capability-title"
                    >
                      {title}
                    </span>
                  </span>
                  <span
                    id={descriptionId}
                    className={`capability-description-wrap${isExpanded ? ' is-expanded' : ''}`}
                    aria-hidden={!isExpanded}
                    onTransitionEnd={(event) => {
                      if (
                        event.target === event.currentTarget &&
                        event.propertyName === 'grid-template-rows'
                      ) {
                        onDescriptionTransitionEnd?.();
                      }
                    }}
                  >
                    <span className="capability-description">
                      {description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
