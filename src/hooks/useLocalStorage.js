import { useState, useEffect } from 'react';


/**
 * Hook personalizado para sincronizar un estado de React con localStorage de forma segura
 * Centraliza la logica de persistencia y evita que la aplicacion se caiga si hay datos dañados o vacios 
 * 
 * @param {string} key - Clave con la que se guarda la informacion en localStorage 
 * @param {*} initialValue - Valor inicial por defecto si no hay nada guardado o si ocurre un error 
 * @returns {[*, Function]} - Arreglo con el valor guardado y la funcion para actualizarlo 
 */
export function useLocalStorage(key, initialValue) {
    //Inicializacion diferida, lee localStorage unicamente en la primera carga del componente 
    const [storedValue, setStoredValue] = useState(() => {
        try{
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        }
        catch (error) {
            console.error(`Error al leer localStorage ("${key}"):`, error);
            return initialValue;
        }
    });

    //Actualiza automaticamente localStorage cada vez que cambia el estado 
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        }
        catch (error){
            console.error(`Error al guardar en localStorage ("${key}"):`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}

