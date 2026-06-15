import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { PublicacionesService } from "./publicaciones.service";

@Controller()
export class PublicacionesController{
    
    constructor(private PublicacionesService: PublicacionesService){

    }

    @Get('/publicaciones')
    funListar(){
        return this.PublicacionesService.listar();
    }

    @Post('/publicaciones')
    funGuardar(@Body() data:any){
        return this.PublicacionesService.guardar(data);
    }

    @Get('/publicaciones/:id')
    funObtener(@Param('id') id:string){
       return this.PublicacionesService.mostrar(+id);
    }

    @Put('/publicaciones/:id')
    funActualizar(@Param('id') id:string, @Body() data:any){
        return {mensaje: "Publicacion editada " + id, data};
    }

    @Delete('publicaciones/:id')
    funEliminar(@Param('id') id:string){
        return {mensaje: "Publicacion eliminada " + id };
    }
}