import { contactos } from "./data/contactos.js";
import { TablaView } from "./views/TablaView.js";
import { BarraBusquedaView } from "./views/BarraBusquedaView.js";
import { FormularioView } from "./views/FormularioView.js"
import { ContactService } from "./services/ContactService.js"; 
import { EventManager } from "./events/EventManager.js";
import { TablaController } from "./controllers/TablaController.js";
import { FormularioController } from "./controllers/FormularioController.js";
import { BarraBusquedaController } from "./controllers/BarraBusquedaController.js";

let contactService = new ContactService(contactos);

let tablaView = new TablaView(contactos);
let barraBusquedaView = new BarraBusquedaView();
let formularioView = new FormularioView();

let tablaController = new TablaController(contactService,formularioView);
let formularioController = new FormularioController(tablaView,contactService,formularioView,contactos,barraBusquedaView);
let barraBusquedaController = new BarraBusquedaController(contactService,barraBusquedaView);

let eventManager = new EventManager(tablaController,formularioController,barraBusquedaController);

barraBusquedaView.generarBarraBusqueda();
tablaView.generarTabla();
eventManager.initEventos();






