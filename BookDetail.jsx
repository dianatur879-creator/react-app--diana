
import React from 'react';

export default function BookDetail({ book, onBack }) {
  if (!book) return null;

  return (
    <div className="detail-wrap">
      <button className="back-btn" onClick={onBack}>← Назад к списку</button>
      <div className="detail-grid">
        <img src={book.cover} alt={book.title} className="detail-cover" onError={(e)=>{e.target.onerror=null; e.target.src='/placeholder-150x220.png'}}/>
        <div className="detail-info">
          <h2>{book.title}</h2>
          <p><strong>Автор:</strong> {book.author}</p>
          <p><strong>Год:</strong> {book.year}</p>
          <p style={{marginTop:12}}>{book.summary}</p>
        </div>
      </div>
    </div>
  );
}
