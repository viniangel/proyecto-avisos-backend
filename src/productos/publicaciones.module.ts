import { Module } from "@nestjs/common";
import { PublicacionesController } from "./publicaciones.controller";
import { PublicacionesService } from "./publicaciones.service";

@Module({
    imports: [],
    controllers: [PublicacionesController],
    providers: [PublicacionesService]
})
export class PublicacionesModule{

}