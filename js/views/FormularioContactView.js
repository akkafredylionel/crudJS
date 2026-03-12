export class FormularioContactView{

    constructor() {}

    generarFormularioContacto(){

        const inputHiddenId = document.createElement('input');
        inputHiddenId.type="number";
        inputHiddenId.id="idContacto";
        inputHiddenId.hidden = true;
        inputHiddenId.disabled = true;

        const divFormularioContacto = document.getElementById('divFormularioContacto');

        const formulario = document.createElement('form');
        formulario.id = 'formulario';

        const fieldset = document.createElement('fieldset');

        const datosPersonal = document.createElement('div');
        datosPersonal.id = 'datosPersonal';
        datosPersonal.appendChild(inputHiddenId);

        let img = document.createElement("img");
        img.id="imgProfil";
        img.setAttribute("src","assets/img/default_profile.jpg");
        datosPersonal.appendChild(img);

        function crearInput(labelText, inputType, inputId, min) {
            const label = document.createElement('label');
            label.setAttribute('for', inputId);
            label.textContent = labelText;

            const input = document.createElement('input');
            input.type = inputType;
            input.id = inputId;
            if (min) input.min = min;

            datosPersonal.appendChild(label);
            datosPersonal.appendChild(input);
        }

        crearInput('Nombre*', 'text', 'nombre');
        crearInput('Apellidos*', 'text', 'apellidos');
        crearInput('Edad', 'number', 'edad', 1);
        crearInput('Direccion', 'text', 'direccion');
        crearInput('Dni', 'text', 'dni');
        crearInput('Telefono*', 'text', 'telefono');

        const labelRelacion = document.createElement('label');
        labelRelacion.setAttribute('for', 'relacion');
        labelRelacion.textContent = 'Relacion';
        const selectRelacion = document.createElement('select');
        selectRelacion.id = 'relacion';
        ['', 'familiar', 'amigo', 'trabajo', 'otro'].forEach(valor => {
            const option = document.createElement('option');
            option.value = valor;
            option.textContent = valor;
            selectRelacion.appendChild(option);
        });
        datosPersonal.appendChild(labelRelacion);
        datosPersonal.appendChild(selectRelacion);

        fieldset.appendChild(datosPersonal);

        const redes = document.createElement('div');
        redes.id = 'redes';

        function crearCheckbox(labelText, inputId) {
            const label = document.createElement('label');
            label.setAttribute('for', inputId);
            label.textContent = labelText;

            const input = document.createElement('input');
            input.type = 'checkbox';
            input.id = inputId;
            input.value = labelText;

            redes.appendChild(label);
            redes.appendChild(input);
        }

        ['Facebook', 'Instagram', 'Twitter', 'Tiktok'].forEach(red => {
            crearCheckbox(red, red.toLowerCase());
        });

        fieldset.appendChild(redes);

        const inputFile = document.createElement('input');
        inputFile.type = 'file';
        inputFile.id = 'imagen';
        inputFile.accept = '.png, .jpg, .jpeg';
        fieldset.appendChild(inputFile);

        formulario.appendChild(fieldset);

        const divInput = document.createElement('div');
        divInput.id = 'divInput';

        const btnInsertar = document.createElement('button');
        btnInsertar.type = 'button';
        btnInsertar.id = 'ContactoBtnInsertar';
        btnInsertar.textContent = 'insertar';

       const btnAplicar = document.createElement('button');
        btnAplicar.type = 'button';
        btnAplicar.id = 'ContactoBtnAplicar';
        btnAplicar.textContent = 'Aplicar';

        const btnVolver = document.createElement('button');
        btnVolver.type = 'button';
        btnVolver.id = 'ContactoBtnVolver';
        btnVolver.textContent = 'volver';

        divInput.appendChild(btnInsertar);
        divInput.appendChild(btnAplicar);
        divInput.appendChild(btnVolver);

        formulario.appendChild(divInput);

        divFormularioContacto.appendChild(formulario);

        document.body.appendChild(divFormularioContacto);
    }
    activarBotonInsertar(){
        document.getElementById("ContactoBtnInsertar").hidden = true;
    }
    desactivarBotonInsertar(){
        document.getElementById("ContactoBtnInsertar").hidden = false;
    }
    activarBotonAplicar(){
        document.getElementById("ContactoBtnAplicar").hidden = true;
    }
    desactivarBotonAplicar(){
        document.getElementById("ContactoBtnAplicar").hidden = false;
    }
}