import { TablaView } from "../views/TablaView.js";
import { Utils } from "./Utils.js";

export class BarraBusquedaController{

    constructor(contactService,barraBusqueda){
        this.utils = new Utils();
        this.contactService = contactService;
        this.barraBusqueda = barraBusqueda;
    }

    buscar(){

        let valueBuscador = document.getElementById("buscador").value;
        let selector = document.getElementById("selector").value;

        if(valueBuscador.length !== 0 && selector.value !== null){

            let contacto = this.contactService.buscarContacto(valueBuscador,selector);
            
            if(contacto){
                this.utils.borrarContenido("divContactos");
                this.utils.borrarContenido("divBuscador");
                let tabla = new TablaView(new Array(contacto));
                this.barraBusqueda.generarBarraBusqueda();
                tabla.generarTabla();
            }
            if(!contacto){
                this.utils.borrarContenido("divContactos");
                this.utils.borrarContenido("divBuscador");
                this.barraBusqueda.generarBarraBusqueda();
                this.utils.mostrarMensaje("Contacto no encontrado");
            }
        }else{
            let buscador = document.getElementById("buscador");
            let select = document.getElementById("selector");
            buscador.style = "border: 2px solid red;"
            buscador.placeholder = "Escriba el "+select.value;
        }
    }

}

