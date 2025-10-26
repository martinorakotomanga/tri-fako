import { Module } from '@nestjs/common';
import { TrashesController } from './controller/trashes.controller';
import { TrashesService } from './service/trashes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trash } from './trash.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule, TypeOrmModule.forFeature([Trash])],
  controllers: [TrashesController],
  providers: [TrashesService],
})
export class TrashesModule {}
