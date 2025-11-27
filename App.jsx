// src/App.jsx
import React, { useState } from 'react';
import booksData from './data/books';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import './index.css';

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedBook = booksData.find(b => b.id === selectedId) || null;

  return (
    <div className="page">
      <header className="app-header">
        <h1>Библиотека — List & Detail</h1>
      </header>

      <main className="app-main">
        {selectedBook ? (
          <BookDetail book={selectedBook} onBack={() => setSelectedId(null)} />
        ) : (
          <BookList books={booksData} onSelect={id => setSelectedId(id)} />
        )}
      </main>

      <footer className="app-footer">
        <small>Пример: список и подробности книги (без роутинга)</small>
      </footer>
    </div>
  );
}
