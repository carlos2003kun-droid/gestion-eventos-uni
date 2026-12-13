import React, { useEffect, useState } from 'react';
import {
  getEventos,
  getParticipantes,
  createParticipante,
  deleteParticipante
} from '../services/api';

function Participantes() {
  const [participantes, setParticipantes] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [nuevo, setNuevo] = useState({
    nombre: '',
    correo: '',
    codigo: '',
    eventoId: ''
  });

  const cargarDatos = async () => {
    try {
      const [resPart, resEv] = await Promise.all([
        getParticipantes(),
        getEventos()
      ]);
      setParticipantes(resPart.data);
      setEventos(resEv.data);
      if (resEv.data.length > 0 && !nuevo.eventoId) {
        setNuevo((prev) => ({ ...prev, eventoId: resEv.data[0].id }));
      }
    } catch (error) {
      console.error('Error al cargar datos:', error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleChange = (e) => {
    setNuevo({ ...nuevo, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createParticipante(nuevo);
      setNuevo({
        nombre: '',
        correo: '',
        codigo: '',
        eventoId: eventos[0]?.id || ''
      });
      cargarDatos();
    } catch (error) {
      alert('Error al inscribir al participante.');
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Deseas cancelar la inscripción de este participante?')) {
      await deleteParticipante(id);
      cargarDatos();
    }
  };

  const obtenerNombreEvento = (eventoId) => {
    const encontrado = eventos.find((ev) => String(ev.id) === String(eventoId));
    return encontrado ? encontrado.titulo : 'Evento no disponible';
  };

  return (
    <div className="container">
      <h2 className="fw-bold mb-4">Gestión de Participantes</h2>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Inscribir Participante</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre Completo</label>
                  <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    placeholder="Ej. Ana Torres"
                    value={nuevo.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Código Universitario</label>
                  <input
                    type="text"
                    name="codigo"
                    className="form-control"
                    placeholder="Ej. U20241020"
                    value={nuevo.codigo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Correo Institucional</label>
                  <input
                    type="email"
                    name="correo"
                    className="form-control"
                    placeholder="atorres@universidad.edu.pe"
                    value={nuevo.correo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Evento a Asistir</label>
                  <select
                    name="eventoId"
                    className="form-select"
                    value={nuevo.eventoId}
                    onChange={handleChange}
                    required
                  >
                    {eventos.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.titulo}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Registrar Inscripción
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Participantes Inscritos ({participantes.length})</h5>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Evento</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {participantes.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-muted py-3">
                          No hay participantes inscritos aún.
                        </td>
                      </tr>
                    ) : (
                      participantes.map((p) => (
                        <tr key={p.id}>
                          <td><span className="badge bg-secondary">{p.codigo}</span></td>
                          <td className="fw-semibold">{p.nombre}</td>
                          <td>{p.correo}</td>
                          <td>{obtenerNombreEvento(p.eventoId)}</td>
                          <td>
                            <button
                              onClick={() => handleEliminar(p.id)}
                              className="btn btn-outline-danger btn-sm"
                            >
                              Quitar
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Participantes;
