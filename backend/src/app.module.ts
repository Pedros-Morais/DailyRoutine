import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { AiModule } from './ai/ai.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DailyNotesModule } from './daily-notes/daily-notes.module';
import { TasksModule } from './tasks/tasks.module';
import { InsightsModule } from './insights/insights.module';

@Module({
  imports: [
    PrismaModule,
    AiModule,
    UsersModule,
    AuthModule,
    DailyNotesModule,
    TasksModule,
    InsightsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
