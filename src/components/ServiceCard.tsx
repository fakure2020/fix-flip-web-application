// filepath: /Users/newusername/Downloads/FIx-flip-web/smart-fix-flip-website-1/src/components/ServiceCard.tsx
import React from "react";
import type { Service } from "../data/services";

type Props = {
  service: Service;
  onClick?: (id: string) => void;
};

export default function ServiceCard({ service, onClick }: Props) {
  const { id, title, short, thumb, image, alt, price } = service;
  return (
    <article className="svc-card" onClick={() => onClick?.(id)} role="button" tabIndex={0}>
      <picture>
        {image && <source srcSet={image} type="image/webp" />}
        <img src={thumb ?? image ?? "/images/placeholder-400.jpg"} alt={alt ?? title} loading="lazy" className="svc-img" />
      </picture>
      <div className="svc-body">
        <h3>{title}</h3>
        {short && <p className="svc-short">{short}</p>}
        {price && <div className="svc-price">{price}</div>}
        <button
          className="svc-cta"
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = `/contact?service=${id}`;
          }}
        >
          Get a Quote
        </button>
      </div>
    </article>
  );
}
