import { Module } from '@nestjs/common';
import { ResumerModule } from './Resumer/resumer.module';

@Module({
  imports: [ResumerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
