import { Utils } from "./Utils.js";

export class TablaController{

    constructor(contactoService,formulario){
        this.contactoService = contactoService;
        this.formulario = formulario; 
        this.utils = new Utils();
    }

    eliminar(event){ 
        let fila = event.target.closest("tr");
        let idContacto = Number(fila.firstChild.textContent);
        if(this.contactoService.eliminarContacto(idContacto)){
            fila.remove();
        }
    }

    mostrarFormulario(){
        this.utils.borrarContenido("divContactos");
        this.utils.borrarContenido("divBuscador");
        this.formulario.generarFormularioContacto(); 
        this.formulario.desactivarBotonInsertar();
        this.formulario.activarBotonAplicar(); 
    }

    modificar(event){
        this.mostrarFormulario();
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

}

