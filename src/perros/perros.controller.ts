import {
  Body,
  Controller,
  Delete,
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
import { PerrosService } from './perros.service.js';
import { CreatePerroDto } from './dto/create-perro.dto.js';
import { UpdatePerroDto } from './dto/update-perro.dto.js';

@Controller('perros')
export class PerrosController {
  constructor(private readonly perrosService: PerrosService) { }
  // PUBLICO
  @Get()
  findAll() {
    return this.perrosService.findAll();
  }

  // PUBLICO
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.perrosService.findOne(id);
  }

  // Rol: ADMIN
  @UseGuards(RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  @Post()
  create(@Body() createPerroDto: CreatePerroDto) {
    return this.perrosService.create(createPerroDto);
  }

  // Rol: ADMIN
  @UseGuards(RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePerroDto: UpdatePerroDto,
  ) {
    return this.perrosService.update(id, updatePerroDto);
  }

  // Rol: ADMIN
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.perrosService.remove(id);
  }
}
