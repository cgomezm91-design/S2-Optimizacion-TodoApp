import { useState, useCallback } from "react";
import './CSS/Todo.css';
import { TodoItems } from './TodoItems';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * Componente principal de la aplicacion To-Do List
 * Administra el estado general de las tareas y delega el guardado en el navegador al hook useLocalStorage
 */
export const Todo = () => {
    //Estado persistente para las tareas y estado controlado para el campo de texto 
    const [todos, setTodos] = useLocalStorage('todos', []);
    const [inputText, setInputText] = useState('');

    /**
     * Procesa el envio del formulario para agregar una tarea nueva 
     * Valida que el usuario no ingrese textos vacios ni solo espacios en blanco
     * 
     * @param {React.FormEvent<HTMLFormElement>} e -Evento de envio del formulario
     */
    const addTodo = (e) => {
        e.preventDefault();
        const trimmed = inputText.trim();
        if (!trimmed) return;

        const newTodo = {
            id: Date.now(), //Identificador unico estable para la propiedad "key" de React
            text: trimmed,
            completed: false, 
        };

        setTodos((prev) => [...prev, newTodo]);
        setInputText('');
    };

    /**
     * Cambia el estado de una tarea específica entre completada y pendiente 
     * Se memoriza con useCallback para mantener la misma referencia y aprovechar React.memo en TodoItems
     * 
     * @param {number} id - Identificador unico de la tarea a modificar 
     */
    const toggleTodo = useCallback(
        (id) => {
            setTodos((prev) =>
                prev.map((todo) =>
                    todo.id === id ? { ...todo, completed: !todo.completed } : todo
                )
            );
        },
        [setTodos] 
    );

    /**
     * Borra una tarea de la lista buscando su identificador
     * Se memoriza con useCallback para evitar renderizados innecesarios en los elementos hijos 
     * 
     * @param {number} id - Identificador unico de la tarea a eliminar 
     */
    const deleteTodo = useCallback(
        (id) => {
            setTodos((prev) => prev.filter((todo) => todo.id !== id));
        },
        [setTodos]
    );

    return (
        <main className="todo">
            <h1 className="todo-header">To-Do List</h1>
            {/* Formulario semantico que permite agregar tareas presionando la tecla Enter */}
            <form className="todo-add" onSubmit={addTodo}>
                {/* Etiqueta oculta visualmente pero accesible para lectores de pantalla */}
                <label
                    htmlFor="todo-input"
                    style={{
                        position: 'absolute',
                        width: '1px',
                        height: '1px',
                        overflow: 'hidden',
                    }}
                >
                    Nueva tarea
                </label>
                <input
                    id="todo-input"
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Add Your Task"
                    className="todo-input"
                />
                <button type="submit" className="todo-add-btn" style={{ border: 'none' }}>
                    ADD
                </button>
            </form>

            {/* Lista semantica de tareas utilizando item.id como clave unica */}
            <ul className="todo-list" style={{ listStyle: 'none', padding: 0}}>
                    {todos.map((item) => (
                        <TodoItems
                        key={item.id}
                        id={item.id}
                        completed={item.completed}
                        text={item.text}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                        />
                    ))}
            </ul>
        </main>
    );
};