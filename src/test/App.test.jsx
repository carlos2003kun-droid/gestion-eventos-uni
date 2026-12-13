import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navbar from '../components/Navbar';

jest.mock(
  'react-router-dom',
  () => ({
    Link: ({ children, to }) => <a href={to}>{children}</a>,
    NavLink: ({ children, to }) => <a href={to}>{children}</a>,
  }),
  { virtual: true }
);

describe('Pruebas de Componentes - Gestión de Eventos Universitarios', () => {
  test('Renderiza correctamente el título y los enlaces de navegación en el Navbar', () => {
    render(<Navbar />);

    expect(screen.getByText(/Eventos Universitarios/i)).toBeInTheDocument();
    expect(screen.getByText(/Crear Evento/i)).toBeInTheDocument();
    expect(screen.getByText(/Participantes/i)).toBeInTheDocument();
  });
});

