export class ContactService{

    constructor(contactos){
        this.contactos = contactos;
    }

    eliminarContacto(id){ 
        const index = this.contactos.findIndex(contacto => contacto.id === id);
        if (index !== -1) { 
            this.contactos.splice(index, 1);
            return true
        }
        return false;
    }

    buscarContactoId(id){
        return this.contactos.find(contacto => contacto.id === id);
    }

    agregarContacto(contacto){

        if(contacto){         
            this.contactos.push(contacto);
            return true;
        }
        return false;
    }

    buscarContacto(value,selector){
        
        if(selector === "nombre"){
           return this.contactos.find(contacto => contacto.nombre === value);
        }
        if(selector === "apellidos"){
           return this.contactos.find(contacto => contacto.apellidos === value);
        }
        if(selector === "dni"){
           return this.contactos.find(contacto => contacto.dni === value);
        }
        if(selector === "telefono"){
           return this.contactos.find(contacto => contacto.telefono === value);
        }
        return null; 
    }

}

