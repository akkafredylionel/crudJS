export class EventManager{

    constructor(controller){
        this.controller = controller; 
    }

    initEventos() {
        document.getElementById("divBuscador").addEventListener("click", (event) => {
            if(event.target.id === "btnBuscar"){
                this.controller.buscarContacto();
            }
        });
        document.getElementById("divContactos").addEventListener("click", (event) => {
            if(event.target.id === "nuevoContacto"){
                this.controller.mostrarFormularioContacto();
            }
            if(event.target.classList.contains("eliminarContacto")){
                this.controller.eliminarContacto(event);
            }
            if(event.target.classList.contains("modificarContacto")){
                this.controller.rellenarFormularioContact(event);
            }
        });
        document.getElementById("divFormularioContacto").addEventListener("click", (event) => {
            if(event.target.id === "ContactoBtnVolver"){
                this.controller.volverTablaContactos("divFormularioContacto")
            }
            if(event.target.id === "ContactoBtnInsertar"){
                this.controller.agregarContacto();
            }
            if(event.target.id === "ContactoBtnAplicar"){
                this.controller.modificarContacto();
            }
        });
    }
}