export class Utils{

    constructor(){}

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

}

