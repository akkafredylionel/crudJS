import { contactos } from "./data/contactos.js";
import { TableView } from "./views/TableView.js";
import { BarraBusquedaView } from "./views/BarraBusquedaView.js";
import { FormularioContactView } from "./views/FormularioContactView.js"
import { ContactService } from "./services/ContactService.js"; 
import { EventManager } from "./events/EventManager.js";
import { ContactController } from "./controllers/ContactController.js";


let tablaView = new TableView(contactos);
let barraBusquedaView = new BarraBusquedaView();
let formularioContactView = new FormularioContactView();
let contactService = new ContactService(contactos);
let contactController = new ContactController(tablaView,contactService,barraBusquedaView,formularioContactView,contactos);
let eventManager = new EventManager(contactController);

barraBusquedaView.generarBarraBusqueda();
tablaView.generarTabla();
eventManager.initEventos();






