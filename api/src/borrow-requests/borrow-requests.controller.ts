import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller()
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post('borrow-requests')
  @UseGuards(JwtAuthGuard)
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get('borrow-requests/mine')
  @UseGuards(JwtAuthGuard)
  findMine(@Req() req: any) {
    return this.service.findMine(req.user.id);
  }

  @Patch('borrow-requests/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto);
  }

  @Get('admin/borrow-requests')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {
    return this.service.findAll();
  }

  @Patch('admin/borrow-requests/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  adminUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto);
  }
}