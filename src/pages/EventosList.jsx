import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEventos, deleteEvento } from '../services/api';

function EventosList() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarEventos = async () => {
    try {
      setCargando(true);
      const res = await getEventos();
      setEventos(res.data);
      setError('');
    } catch (err) {
      setError('No se pudo conectar con la API. Asegúrate de ejecutar "npm run server".');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const handleEliminar = async (id, titulo) => {
    if (window.confirm(`¿Seguro que deseas eliminar el evento "${titulo}"?`)) {
      try {
        await deleteEvento(id);
        setEventos(eventos.filter((ev) => ev.id !== id));
      } catch (err) {
        alert('Error al eliminar el evento.');
      }
    }
  };

  const eventosFiltrados = eventos.filter((ev) =>
    ev.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    ev.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1">Eventos Universitarios</h2>
          <p className="text-muted mb-0">Gestiona y consulta las actividades académicas disponibles</p>
        </div>
        <Link to="/nuevo-evento" className="btn btn-success">
          + Nuevo Evento
        </Link>
      </div>

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por título o categoría..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {cargando ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Cargando eventos...</p>
        </div>
      ) : eventosFiltrados.length === 0 ? (
        <div className="alert alert-info">No se encontraron eventos registrados.</div>
      ) : (
        <div className="row g-4">
          {eventosFiltrados.map((evento) => (
            <div className="col-md-6 col-lg-4" key={evento.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-info text-dark align-self-start mb-2">
                    {evento.categoria}
                  </span>
                  <h5 className="card-title fw-bold">{evento.titulo}</h5>
                  <p className="card-text text-muted small flex-grow-1">
                    {evento.descripcion}
                  </p>
                  <ul className="list-unstyled small mb-3">
                    <li><strong>📅 Fecha:</strong> {evento.fecha}</li>
                    <li><strong>📍 Lugar:</strong> {evento.lugar}</li>
                    <li><strong>👥 Capacidad:</strong> {evento.capacidad} personas</li>
                  </ul>
                  <div className="d-flex gap-2 mt-auto">
                    <Link
                      to={`/editar-evento/${evento.id}`}
                      className="btn btn-outline-primary btn-sm flex-grow-1"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => handleEliminar(evento.id, evento.titulo)}
                      className="btn btn-outline-danger btn-sm flex-grow-1"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EventosList;
