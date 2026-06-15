import { Injectable } from "@nestjs/common";


export class PublicacionesService{
    publicaciones: any[] = [
        {
            id: 1,
            titulo: "Se requiere un programador backend",
            descripcion: "Que tenga experiencia",
            imagen: "www.wikipedia.com",
            estado: true
        }
    ];

    listar(){
        return {mensaje: "Lista de publicaciones", data: this.publicaciones};
    }

    guardar(data: any){
        this.publicaciones.push(data);
        return {mensaje: "Publicacion Guardada", data};
    }

    mostrar(id: number){
        let publicacion = this.publicaciones.find(pub => pub.id === id);
        return {mensaje: "Publicacion obtenida " + id, data: publicacion};
    }
}