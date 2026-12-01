import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/decorators/current-user.decorator.js';
import { AdopcionesService } from './adopciones.service.js';
import { CreateAdopcionDto } from './dto/create-adopcion.dto.js';
import { UpdateAdopcionDto } from './dto/update-adopcion.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('adopciones')
export class AdopcionesController {
  constructor(private readonly adopcionesService: AdopcionesService) { }

  // Rol: ADMIN
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Get()
  findAll() {
    return this.adopcionesService.findAll();
  }

  // LOGEADO
  @Get('mias')
  findMine(@CurrentUser() user: JwtPayload) {
    return this.adopcionesService.findMine(user.id);
  }

  // LOGEADO
  @Post()
  create(
    @CurrentUser() user: JwtPayload,
    @Body() createAdopcionDto: CreateAdopcionDto,
  ) {
    return this.adopcionesService.create(
      createAdopcionDto.perroId,
      createAdopcionDto,
    );
  }

  // Rol: ADMIN
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAdopcionDto: UpdateAdopcionDto,
  ) {
    return this.adopcionesService.update(id, updateAdopcionDto);
  }
}
