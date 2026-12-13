import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createEvento, getEventoById, updateEvento } from '../services/api';

function EventoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const esEdicion = Boolean(id);

  const [formulario, setFormulario] = useState({
    titulo: '',
    fecha: '',
    lugar: '',
    capacidad: '',
    categoria: 'Tecnología',
    descripcion: ''
  });

  useEffect(() => {
    if (esEdicion) {
      getEventoById(id)
        .then((res) => setFormulario(res.data))
        .catch(() => alert('No se pudo cargar el evento.'));
    }
  }, [id, esEdicion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const datosEnviar = { ...formulario, capacidad: Number(formulario.capacidad) };
      if (esEdicion) {
        await updateEvento(id, datosEnviar);
      } else {
        await createEvento(datosEnviar);
      }
      navigate('/');
    } catch (error) {
      alert('Error al guardar el evento. Verifica que el servidor esté encendido.');
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h3 className="fw-bold mb-3">
                {esEdicion ? 'Editar Evento' : 'Registrar Nuevo Evento'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Título del Evento</label>
                  <input
                    type="text"
                    name="titulo"
                    className="form-control"
                    value={formulario.titulo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Fecha</label>
                    <input
                      type="date"
                      name="fecha"
                      className="form-control"
                      value={formulario.fecha}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Capacidad Máxima</label>
                    <input
                      type="number"
                      name="capacidad"
                      className="form-control"
                      min="1"
                      value={formulario.capacidad}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Lugar / Auditorio</label>
                    <input
                      type="text"
                      name="lugar"
                      className="form-control"
                      value={formulario.lugar}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Categoría</label>
                    <select
                      name="categoria"
                      className="form-select"
                      value={formulario.categoria}
                      onChange={handleChange}
                    >
                      <option value="Tecnología">Tecnología</option>
                      <option value="Seguridad Informática">Seguridad Informática</option>
                      <option value="Ciencia e Investigación">Ciencia e Investigación</option>
                      <option value="Cultura y Deporte">Cultura y Deporte</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Descripción</label>
                  <textarea
                    name="descripcion"
                    className="form-control"
                    rows="3"
                    value={formulario.descripcion}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-grow-1">
                    {esEdicion ? 'Actualizar Evento' : 'Guardar Evento'}
                  </button>
                  <Link to="/" className="btn btn-secondary">
                    Cancelar
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventoForm;
