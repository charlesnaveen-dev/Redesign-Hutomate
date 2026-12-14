import React, { useLayoutEffect, useRef } from 'react';
import './IndustriesSection.css';

const INDUSTRIES = [
  {
    name: 'Healthcare',
    image: '/images/industries/healthcare.webp',
    alt: 'Contemporary healthcare reception with a curved desk and blue tile accents.',
  },
  {
    name: 'Education',
    image: '/images/industries/education.webp',
    alt: 'University campus building framed by a broad green lawn.',
  },
  {
    name: 'Real Estate',
    image: '/images/industries/real-estate.webp',
    alt: 'Modern commercial towers viewed from below.',
  },
  {
    name: 'Retail & E-commerce',
    image: '/images/industries/retail.webp',
    alt: 'Customer browsing a neatly arranged selection of clothes in a boutique.',
  },
  {
    name: 'Professional Services',
    image: '/images/industries/professional-services.webp',
    alt: 'Daylit conference room in a contemporary professional office.',
  },
  {
    name: 'Hospitality',
    image: '/images/industries/hospitality.webp',
    alt: 'Resort hotel with an outdoor pool and timber guest suites.',
  },
  {
    name: 'Manufacturing',
    image: '/images/industries/manufacturing.webp',
    alt: 'Engineer working with equipment in a bright manufacturing facility.',
  },
  {
    name: 'Logistics & Supply Chain',
    image: '/images/industries/logistics.webp',
    alt: 'Packages and shelves inside a large fulfillment warehouse.',
  },
  {
    name: 'Banking & Financial Services',
    image: '/images/industries/banking.webp',
    alt: 'The historic Commerzbank building in Frankfurt.',
  },
  {
    name: 'Insurance',
    image: '/images/industries/insurance.webp',
    alt: 'Two people reviewing and signing documents at a desk.',
  },
  {
    name: 'Automotive',
    image: '/images/industries/automotive.webp',
    alt: 'A white car displayed in a contemporary showroom.',
  },
  {
    name: 'Travel & Tourism',
    image: '/images/industries/travel.webp',
    alt: 'Visitors boating on a clear alpine lake surrounded by mountains.',
  },
];

export default function IndustriesSection({
  sectionRef,
  eyebrowRef,
  headingRef,
  supportingRef,
  showcaseHeadingRef,
  itemRefs,
}) {
  const galleryRef = useRef(null);
  const progressRef = useRef(null);
  const dragRef = useRef(null);

  const updateProgress = () => {
    const gallery = galleryRef.current;
    const progress = progressRef.current;
    if (!gallery || !progress) return;

    const maxScroll = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
    const progressValue =
      maxScroll <= 0 || gallery.scrollLeft >= maxScroll - 0.5
        ? 1
        : gallery.scrollLeft / maxScroll;
    progress.style.transform = `scaleX(${Math.max(
      0,
      Math.min(1, progressValue)
    )})`;
  };

  useLayoutEffect(() => {
    const gallery = galleryRef.current;
    const strip = gallery?.querySelector('.industries-strip');
    if (!gallery || !strip) return undefined;

    updateProgress();

    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(gallery);
    resizeObserver.observe(strip);

    return () => resizeObserver.disconnect();
  }, []);

  const handlePointerDown = (event) => {
    if (
      (event.pointerType !== 'mouse' && event.pointerType !== 'pen') ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
    };
    event.currentTarget.classList.add('is-dragging');
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    event.preventDefault();
    event.currentTarget.scrollLeft =
      drag.startScroll - (event.clientX - drag.startX);
    updateProgress();
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const gallery = event.currentTarget;
    dragRef.current = null;
    gallery.classList.remove('is-dragging');
    if (
      event.type !== 'lostpointercapture' &&
      gallery.hasPointerCapture(event.pointerId)
    ) {
      gallery.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="industries-section"
      aria-labelledby="industries-heading"
    >
      <div className="industries-inner">
        <header className="industries-intro">
          <p ref={eyebrowRef} className="industries-eyebrow">
            INDUSTRIES WE SERVE
          </p>
          <h2 id="industries-heading" className="industries-heading">
            <span className="industries-heading-clip">
              <span ref={headingRef} className="industries-heading-inner">
                Intelligence for every industry.
              </span>
            </span>
          </h2>
          <p ref={supportingRef} className="industries-supporting">
            We bring intelligent automation to businesses across industries,
            helping teams simplify operations and work smarter.
          </p>
        </header>

        <div className="industries-showcase">
          <h3
            ref={showcaseHeadingRef}
            id="industries-showcase-heading"
            className="industries-showcase-heading"
          >
            INDUSTRIES WE BUILD FOR
          </h3>
          <div className="industries-gallery">
            <div
              ref={galleryRef}
              className="industries-gallery-viewport"
              role="region"
              aria-label="Industries Hutomate builds for"
              tabIndex={0}
              onScroll={updateProgress}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onLostPointerCapture={handlePointerEnd}
              onDragStart={(event) => event.preventDefault()}
            >
              <ul
                className="industries-strip"
                aria-labelledby="industries-showcase-heading"
              >
                {INDUSTRIES.map(({ name, image, alt }, index) => (
                  <li
                    key={name}
                    ref={(element) => {
                      if (itemRefs?.current) itemRefs.current[index] = element;
                    }}
                    className="industries-tile"
                  >
                    <div className="industries-image-frame">
                      <img
                        className="industries-image"
                        src={image}
                        alt={alt}
                        width="640"
                        height="800"
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />
                      <span className="industries-label">{name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="industries-gallery-progress" aria-hidden="true">
              <span ref={progressRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
