import { BadRequestException, Body, Controller, Get, Module, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { IsBoolean, IsDateString, IsEmail, IsString, MaxLength, MinLength, Equals } from 'class-validator';
import { UserRole } from '@prisma/client';
import { PrismaModule } from '@/prisma/prisma.module';
import { PrismaService } from '@/prisma/prisma.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { Roles } from '@/auth/decorators/roles.decorator';

class WorkshopDto {
  @IsString() @MinLength(3) @MaxLength(150) name!: string;
  @IsString() @MinLength(10) @MaxLength(5000) description!: string;
  @IsDateString() date!: string;
  @IsString() @MinLength(3) @MaxLength(300) location!: string;
  @IsBoolean() published!: boolean;
}
class InterestDto {
  @IsString() @MinLength(2) @MaxLength(100) name!: string;
  @IsEmail() @MaxLength(254) email!: string;
  @Equals(true) privacyAccepted!: boolean;
}
@Controller('workshops')
class PublicWorkshopsController {
  constructor(private readonly db: PrismaService) {}
  @Get() list() { return this.db.workshop.findMany({ where: { published: true, date: { gt: new Date() } }, orderBy: { date: 'asc' } }); }
  @Post(':id/interests') async register(@Param('id', ParseIntPipe) id: number, @Body() dto: InterestDto) {
    const workshop = await this.db.workshop.findFirst({ where: { id, published: true, date: { gt: new Date() } } });
    if (!workshop) throw new BadRequestException('Esta formação já não aceita pedidos de inscrição.');
    const email = dto.email.trim().toLowerCase();
    await this.db.workshopInterest.upsert({ where: { workshopId_email: { workshopId: id, email } }, create: { workshopId: id, email, name: dto.name.trim(), privacyAcceptedAt: new Date() }, update: {} });
    return { message: 'Pedido registado. Entraremos em contacto para confirmar a inscrição.' };
  }
}
@Controller('admin/workshops')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SYSTEM_ADMIN)
class AdminWorkshopsController {
  constructor(private readonly db: PrismaService) {}
  @Get() list() { return this.db.workshop.findMany({ orderBy: { date: 'desc' }, include: { interests: { orderBy: { createdAt: 'desc' } } } }); }
  @Post() create(@Body() dto: WorkshopDto) { return this.db.workshop.create({ data: { ...dto, date: new Date(dto.date) } }); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: WorkshopDto) { return this.db.workshop.update({ where: { id }, data: { ...dto, date: new Date(dto.date) } }); }
}
@Module({ imports: [PrismaModule], controllers: [PublicWorkshopsController, AdminWorkshopsController] })
export class WorkshopsModule {}
