export class TablaView{

    constructor(data = []) {
        this.columnas = data.length ? Object.keys(data[0]) : [];
        this.filas = data;
    }

    generarTabla(){
        this.crearTabla();
        this.rellenarColumnas(); 
        this.rellenarFilas();
    }

    rellenarColumnas(){
        let elementTable = document.getElementById("tablaContactos");
        let elementTr = document.getElementById("cabecera");
        for(let index = 0 ; index < this.columnas.length ; index++){
            let elementTh = document.createElement("th");
            elementTh.textContent = this.columnas[index].toUpperCase();
            elementTr.appendChild(elementTh);                
        } 
        elementTable.appendChild(elementTr);      
    }

    rellenarFilas(){

        let tablaContactos = document.getElementById("tablaContactos");

        for(let index = 0 ; index < this.filas.length; index++){
            
            let elementTr = document.createElement("tr");

            elementTr.setAttribute("id","filaContacto");

            this.columnas.forEach( col => { 
                
                let columna = document.createElement("td");
                if( col === "foto"){
                    let img = document.createElement("img");
                    img.setAttribute("src",this.filas[index][col]);
                    columna.appendChild(img);
                    elementTr.appendChild(columna);
                }else if(col === "acciones"){
                    let btnEliminar = document.createElement("button");
                    btnEliminar.setAttribute("class","eliminarContacto")
                    btnEliminar.textContent="Eliminar";
                    let btnModificar = document.createElement("button");
                    btnModificar.setAttribute("class","modificarContacto");
                    btnModificar.textContent="Modificar";
                    columna.appendChild(btnEliminar);
                    columna.appendChild(btnModificar);
                    elementTr.appendChild(columna);
                }else{
                    columna.textContent = this.filas[index][col];
                    elementTr.appendChild(columna);
                }
                
            } );
            tablaContactos.appendChild(elementTr);
        }
    }

    crearTabla(){
        let divContactos = document.getElementById("divContactos");
        const tabla = document.createElement("table");
        tabla.id = "tablaContactos";
        const cabecera = document.createElement("tr");
        cabecera.id = "cabecera";
        tabla.appendChild(cabecera);
        const boton = document.createElement("button");
        boton.id = "nuevoContacto";
        boton.textContent = "Nuevo contacto"; 
        divContactos.appendChild(tabla);
        divContactos.appendChild(boton);
        document.body.appendChild(divContactos);
    }

}



