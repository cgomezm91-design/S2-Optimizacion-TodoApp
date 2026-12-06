import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from "vitest";
import {Todo} from './Todo';

describe ('Pruebas funcionales del componente Todo', () => {
    // Limpia localStorage antes de cada prueba para evitar datos residuales 
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('debe renderizar el título, el campo de texto y el botón ADD', () => {
        render(<Todo />);

        expect(screen.getByRole('heading', { name: /to-do list/i })).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/add your task/i )).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
    });

    it('debe permitir agregar una tarea nueva y limpiar el campo de texto', async () => {
        const user = userEvent.setup();
        render(<Todo />);

        const input = screen.getByPlaceholderText(/add your task/i);
        const addButton = screen.getByRole('button', {name: /add/i });

        await user.type(input, 'Estudiar React Testing Library');
        await user.click(addButton);

        expect(screen.getByText('Estudiar React Testing Library')).toBeInTheDocument();
        expect(input).toHaveValue('');
    });

    it('no debe agregar tareas vacias o compuestas solo por espacios', async () => {
        const user = userEvent.setup();
        render(<Todo />);

        const input = screen.getByPlaceholderText(/add your task/i);
        const addButton = screen.getByRole('button', {name: /add/i });

        await user.type(input, '     ');
        await user.click(addButton);

        expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    });

    it('debe marcar una tarea como completada y volverla a pendiente al hacer clic', async () => {
    const user = userEvent.setup();
    render(<Todo />);

    const input = screen.getByPlaceholderText(/add your task/i);
    await user.type(input, 'Hacer el informe técnico{enter}');

    const toggleButton = screen.getByRole('button', {
      name: /marcar "hacer el informe técnico" como completada/i,
    });

    // Marcar como completada
    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true');
    expect(toggleButton).toHaveClass('line-through');

    // Volver a pendiente
    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false');
    expect(toggleButton).not.toHaveClass('line-through');
  });

  it('debe eliminar una tarea de la lista al presionar el botón de borrar', async () => {
    const user = userEvent.setup();
    render(<Todo />);

    const input = screen.getByPlaceholderText(/add your task/i);
    await user.type(input, 'Tarea temporal{enter}');

    expect(screen.getByText('Tarea temporal')).toBeInTheDocument();

    const deleteButton = screen.getByRole('button', {
      name: /eliminar tarea "tarea temporal"/i,
    });
    await user.click(deleteButton);

    expect(screen.queryByText('Tarea temporal')).not.toBeInTheDocument();
  });

  it('debe persistir las tareas en localStorage', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Todo />);

    const input = screen.getByPlaceholderText(/add your task/i);
    await user.type(input, 'Revisar despliegue en Netlify{enter}');

    // Simula cerrar y volver a abrir la aplicación
    unmount();
    render(<Todo />);

    expect(screen.getByText('Revisar despliegue en Netlify')).toBeInTheDocument();
  });
})