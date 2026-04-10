// filepath: /Users/newusername/Downloads/FIx-flip-web/smart-fix-flip-website-1/src/pages/Home.tsx
import React from "react";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";
import "../styles/services.css";

export default function Home() {
  return (
    <main>
      <h1>Smart Fix & Flip — Services</h1>
      <section className="svc-grid" aria-label="Services">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} onClick={(id) => (window.location.href = `/services/${id}`)} />
        ))}
      </section>
    </main>
  );
}
