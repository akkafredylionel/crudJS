export class BarraBusquedaView{

    constructor() {}

    generarBarraBusqueda(){
        // Crear el contenedor
        const divBuscador = document.getElementById('divBuscador');

        // Crear el selector
        const selector = document.createElement('select');
        selector.id = 'selector';

        // Opciones del selector
        const opciones = [
            { value: 'nombre', text: 'Nombre' },
            { value: 'apellidos', text: 'Apellidos' },
            { value: 'dni', text: 'DNI' },
            { value: 'telefono', text: 'Telefono' }
        ];

        opciones.forEach(op => {
            const option = document.createElement('option');
            option.value = op.value;
            option.textContent = op.text;
            selector.appendChild(option);
        });

        // Crear input de búsqueda
        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'buscador';
        input.placeholder = '🔍';  // Unicode de lupa

        // Crear botón
        const button = document.createElement('button');
        button.id = 'btnBuscar';
        button.textContent = 'Buscar';

        // Agregar todos los elementos al div
        divBuscador.appendChild(selector);
        divBuscador.appendChild(input);
        divBuscador.appendChild(button);

        // Insertar el div en el body o en algún contenedor existente
        document.body.appendChild(divBuscador);
    }
}