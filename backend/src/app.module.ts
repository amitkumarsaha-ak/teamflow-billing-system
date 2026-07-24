import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { DatabaseModule } from './database/database.module';

import { OrganizationsModule } from './organizations/organizations.module';
import { MembersModule } from './members/members.module';
import { CreditUsageModule } from './credit-usage/credit-usage.module';
import { BillingModule } from './billing/billing.module';
import { InvoicesModule } from './invoices/invoices.module';

@Module({
  imports: [
    DatabaseModule,
    OrganizationsModule,
    MembersModule,
    CreditUsageModule,
    BillingModule,
    InvoicesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}