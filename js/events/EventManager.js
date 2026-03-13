export class EventManager{

    constructor(tablaController,formularioController,barraBusquedaController){
        this.tablaController = tablaController;
        this.formularioController = formularioController;
        this.barraBusquedaController = barraBusquedaController; 
    }

    initEventos() {
        document.getElementById("divBuscador").addEventListener("click", (event) => {
            if(event.target.id === "btnBuscar"){
                this.barraBusquedaController.buscar();
            }
        });
        document.getElementById("divContactos").addEventListener("click", (event) => {
            if(event.target.id === "nuevoContacto"){
                this.tablaController.mostrarFormulario();
            }
            if(event.target.classList.contains("eliminarContacto")){
                this.tablaController.eliminar(event);
            }
            if(event.target.classList.contains("modificarContacto")){
                this.tablaController.modificar(event);
            }
        });
        document.getElementById("divFormularioContacto").addEventListener("click", (event) => {
            if(event.target.id === "ContactoBtnVolver"){
                this.formularioController.volver("divFormularioContacto")
            }
            if(event.target.id === "ContactoBtnInsertar"){
                this.formularioController.insertar();
            }
            if(event.target.id === "ContactoBtnAplicar"){
                this.formularioController.aplicar();
            }
        });
    }
}