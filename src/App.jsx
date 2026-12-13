import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventosList from './pages/EventosList';
import EventoForm from './pages/EventoForm';
import Participantes from './pages/Participantes';

function App() {
  return (
    <BrowserRouter>
      <div className="min-vh-100 bg-light pb-5">
        <Navbar />
        <Routes>
          <Route path="/" element={<EventosList />} />
          <Route path="/nuevo-evento" element={<EventoForm />} />
          <Route path="/editar-evento/:id" element={<EventoForm />} />
          <Route path="/participantes" element={<Participantes />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
