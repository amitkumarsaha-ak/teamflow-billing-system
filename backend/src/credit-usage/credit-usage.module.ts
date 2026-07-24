import { Module } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module';

import { CreditUsageController } from './credit-usage.controller';
import { CreditUsageService } from './credit-usage.service';

@Module({
  imports: [DatabaseModule],
  controllers: [CreditUsageController],
  providers: [CreditUsageService],
})
export class CreditUsageModule {}