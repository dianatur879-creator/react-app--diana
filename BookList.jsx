// src/components/BookList.jsx
import React from 'react';
const FALLBACK = '/placeholder-book-60x88.png'; // добавим файл в public или используем внешний URL

export default function BookList({ books, onSelect }) {
  return (
    <div>
      <h2 className="section-title">Список книг</h2>
      <ul className="book-list">
        {books.map(b => (
          <li key={b.id} className="book-item" onClick={() => onSelect(b.id)}>
            <img
              src={b.cover}
              alt={b.title}
              className="book-thumb"
              onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK; }}
            />
            <div className="book-meta">
              <div className="book-title">{b.title}</div>
              <div className="book-sub">{b.author} — {b.year}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
