import { TableView } from "../views/TableView.js";

export class ContactController{

    constructor(tabla ,contactoService,barraBusqueda,formulario,contactos){
        this.tablaContactos = tabla;
        this.contactoService = contactoService;
        this.barraBusqueda = barraBusqueda;
        this.formulario = formulario; 
        this.contactos = contactos;
    }

    eliminarContacto(event){ 
        let fila = event.target.closest("tr");
        let idContacto = Number(fila.firstChild.textContent) ;
        if(this.contactoService.eliminarContacto(idContacto)){
            fila.remove();
        }
    }

    rellenarFormularioContact(event){
        this.mostrarFormularioContacto();
        this.formulario.desactivarBotonAplicar();
        this.formulario.activarBotonInsertar();

        let fila = event.target.closest("tr");
        let idContacto = Number(fila.firstChild.textContent) ;
        let contacto = this.contactoService.buscarContactoId(idContacto);
        let redes = contacto.redesSociales;

        document.getElementById("idContacto").value = idContacto;
        document.getElementById("imgProfil").setAttribute("src",contacto.foto);
        document.getElementById("nombre").value = contacto.nombre;
        document.getElementById("apellidos").value = contacto.apellidos;
        document.getElementById("edad").value = contacto.edad;
        document.getElementById("direccion").value = contacto.direccion;
        document.getElementById("dni").value = contacto.dni;
        document.getElementById("telefono").value = contacto.telefono;
        document.getElementById("relacion").value = contacto.relacion;
        let redesSociales = document.getElementById("redes").getElementsByTagName("input");
    
        Array.from(redesSociales).forEach(input =>{
            if(redes.includes(input.value)){
                input.checked = true;
            }
        }) 
    }

    modificarContacto(){

        let nombre = document.getElementById("nombre");
        let apellidos = document.getElementById("apellidos");
        let edad = document.getElementById("edad");
        let relacion = document.getElementById("relacion");
        let direccion = document.getElementById("direccion");
        let dni = document.getElementById("dni");
        let telefono = document.getElementById("telefono");
        let redes = document.getElementById("redes").getElementsByTagName("input");
        let imagen = document.getElementById("imagen");

        if(this.validacionFormulario([nombre, apellidos, edad, relacion])){

            let idContacto = Number(document.getElementById("idContacto").value);
            let contacto = this.contactoService.buscarContactoId(idContacto);
            contacto.nombre = nombre.value;
            contacto.apellidos = apellidos.value;
            contacto.edad = edad.value ;
            contacto.direccion = direccion.value;
            contacto.dni = dni.value;
            contacto.telefono = telefono.value;
            contacto.relacion = relacion.value;
            if (imagen.files.length > 0) {contacto.foto = "assets/img/" + imagen.files[0].name;}           
            let redesSociales = [];
            Array.from(redes).forEach(input =>{ if(input.checked){redesSociales.push(input.value);}});
            contacto.redesSociales = redesSociales;           
    
            this.borrarContenido("divFormularioContacto");
            this.barraBusqueda.generarBarraBusqueda();
            this.tablaContactos.generarTabla();
        }

    }

    agregarContacto(){

        let nombre = document.getElementById("nombre");
        let apellidos = document.getElementById("apellidos");
        let edad = document.getElementById("edad");
        let direccion = document.getElementById("direccion");
        let dni = document.getElementById("dni");
        let telefono = document.getElementById("telefono");
        let relacion = document.getElementById("relacion");
        let redes = document.querySelectorAll("#redes input");
        let nombreArchivo = document.getElementById("imagen").value.split("\\").pop();
        if(!nombreArchivo){ 
            nombreArchivo = "default_profile.jpg"
        }
        let redesSeleccionados = [];

        let ids = [];
        this.contactos.forEach( c => {ids.push(c.id); } )
    
        Array.from(redes).forEach(input =>{
            if(input.checked){
                redesSeleccionados.push(input.value)
            }
        }) 
    
        let contacto =  {
                          "id": ids.length ? Math.max(...ids) + 1 : 1,
                          "nombre": nombre.value,
                          "apellidos": apellidos.value,
                          "edad": edad.value,
                          "direccion": direccion.value,
                          "dni": dni.value,
                          "telefono": telefono.value,
                          "relacion": relacion.value,
                          "redesSociales": redesSeleccionados.toLocaleString(),
                          "foto": "assets/img/"+nombreArchivo,
                          "acciones": "",
                          "canciones":[]
                        } 

        if(this.validacionFormulario([nombre, apellidos, edad, relacion]) 
            && this.contactoService.agregarContacto(contacto)){         
            this.borrarContenido("divFormularioContacto");
            this.barraBusqueda.generarBarraBusqueda();
            this.tablaContactos.generarTabla();
        }
    }

    mostrarFormularioContacto(){
        this.borrarContenido("divContactos");
        this.borrarContenido("divBuscador");
        this.formulario.generarFormularioContacto(); 
        this.formulario.desactivarBotonInsertar();
        this.formulario.activarBotonAplicar(); 
    }

    volverTablaContactos(elemento){
        this.borrarContenido(elemento);
        this.barraBusqueda.generarBarraBusqueda();
        this.tablaContactos.generarTabla();
    }

    buscarContacto(){

        let valueBuscador = document.getElementById("buscador").value;
        let selector = document.getElementById("selector").value;

        if(valueBuscador.length !== 0 && selector.value !== null){

            let contacto = this.contactoService.buscarContacto(valueBuscador,selector);
            
            if(contacto){
                this.borrarContenido("divContactos");
                this.borrarContenido("divBuscador");
                let tabla = new TableView(new Array(contacto));
                this.barraBusqueda.generarBarraBusqueda();
                tabla.generarTabla();
            }
            if(!contacto){
                this.borrarContenido("divContactos");
                this.borrarContenido("divBuscador");
                let tabla = new TableView();
                this.barraBusqueda.generarBarraBusqueda();
                this.mostrarMensaje("Contacto no encontrado");
            }
        }else{
            let buscador = document.getElementById("buscador");
            let select = document.getElementById("selector");
            buscador.style = "border: 2px solid red;"
            buscador.placeholder = "Escriba el "+select.value;
        }
    }

    borrarContenido(idContenido){
        let contenido = document.getElementById(idContenido);
        while (contenido.firstChild) {
            contenido.removeChild(contenido.firstChild);
        }   
    }

    mostrarMensaje(mensaje){
        let divContactos = document.getElementById("divContactos");
        let divMensaje = document.createElement('div');
        divMensaje.id="divMensaje";
        let paragrafo = document.createElement('p');
        paragrafo.textContent = mensaje;
        divMensaje.appendChild(paragrafo);
        divContactos.appendChild(divMensaje);
    }

    validacionFormulario(data) {   
        let datosValidos = true;
        data.forEach(element => {  
            if (!element.value) {
                element.placeholder = "Campo obligatorio";
                element.classList.add("placeholder-error");
                datosValidos = false;
            }
            if (element.tagName === "SELECT" && !element.value) {
                element.classList.add("select-error");
                datosValidos = false;
            }
        });
        return datosValidos;
    }
}

