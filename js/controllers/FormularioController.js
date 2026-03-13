import { Utils } from "./Utils.js";

export class FormularioController{

    constructor(tabla ,contactoService,formulario,contactos,barraBusqueda){
        this.tablaContactos = tabla;
        this.contactoService = contactoService;
        this.formulario = formulario; 
        this.contactos = contactos;
        this.barraBusqueda = barraBusqueda;
        this.utils = new Utils();
    }

    aplicar(){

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
    
            this.utils.borrarContenido("divFormularioContacto");
            this.barraBusqueda.generarBarraBusqueda();
            this.tablaContactos.generarTabla();
        }

    }

    insertar(){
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
                          "acciones": ""
                        } 

        if(this.validacionFormulario([nombre, apellidos, edad, relacion]) 
            && this.contactoService.agregarContacto(contacto)){         
            this.utils.borrarContenido("divFormularioContacto");
            this.barraBusqueda.generarBarraBusqueda();
            this.tablaContactos.generarTabla();
        }
    }

    volver(elemento){
        this.utils.borrarContenido(elemento);
        this.barraBusqueda.generarBarraBusqueda();
        this.tablaContactos.generarTabla();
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

