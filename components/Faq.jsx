'use client';

import { useState } from 'react';

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="faq">
      {items.map((item, index) => (
        <div className={`faq-item ${openIndex === index ? 'open' : ''}`} key={item.question}>
          <button className="faq-q" type="button" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
            {item.question}<span>+</span>
          </button>
          <div className="faq-a"><p>{item.answer}</p></div>
        </div>
      ))}
    </div>
  );
}
