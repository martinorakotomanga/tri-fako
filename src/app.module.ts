import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { WithdrawalsModule } from './withdrawals/withdrawals.module';
import { TrashesModule } from './trashes/trashes.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'tri-fako',
      autoLoadEntities: true,
      synchronize: true,
      invalidWhereValuesBehavior: {
        null: 'throw',
      },
    }),
    UsersModule,
    WithdrawalsModule,
    TrashesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
