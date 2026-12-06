import { memo } from "react";
import './CSS/TodoItems.css';
import tick from './Assets/tick.png';
import not_tick from './Assets/not_tick.png';
import cross from './Assets/cross.png';

/**
 * Componente encargado de mostrar cada tarea individual dentro de la lista 
 * Se envuelve en React.memo para evitar volver a dibujarlo cuando otras tareas cambian 
 * 
 * @param {Object} props
 * @param {number} props.id - Identificador unico de la tarea 
 * @param {boolean} props.completed - Indica si la tarea ya esta marcada como lista 
 * @param {string} props.text - Texto descriptivo de la tarea
 * @param {Function} props.onToggle - Funcion para cambiar el estado entre pendiente y completada 
 * @param {Function} props.onDelete - Funcion para borrar la tarea de la lista 
 */
export const TodoItems = memo(({ id, completed, text, onToggle, onDelete }) => {
    return (
        <li className="todoitems">
            {/* Botón semántico que permite interactuar tanto con clic como con el teclado (Tab, Enter, Espacio) */}
            <button
              type="button"
              className={`todoitems-container ${completed ? 'line-through' : ''}`}
              onClick={ () => onToggle(id)}
              aria-pressed={completed}
              aria-label={
                completed
                ? `Marcar "${text}" como pendiente`
                : `Marcar "${text}" como completada`
              }
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
                {/* Imagen decorativa: se oculta a los lectores de pantalla porque el boton ya explica la accion */}
                <img src= {completed ? tick : not_tick} alt="" aria-hidden="true" />
                <span className="todoitems-text">{text}</span>
            </button>
            {/* Boton accesible para borrar la tarea */}
            <button
              type="button"
              className="todoitems-cross-icon"
              onClick={() => onDelete(id)}
              aria-label={`Eliminar tarea "${text}"`}
              style={{ background: 'none', border:'none', cursor: 'pointer'}}
              >
                <img src={cross} alt="" aria-hidden="true" />
            </button>
        </li>
    );
});

//Nombre para identificar el componente facilmente en React DevTools
TodoItems.displayName = 'TodoItems';
