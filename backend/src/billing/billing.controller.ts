import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { BillingService } from './billing.service';

@Controller('organizations/:organizationId/billing')
export class BillingController {
  constructor(
    private readonly billingService: BillingService,
  ) {}

  @Get('upcoming-invoice')
  getUpcomingInvoice(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,
  ) {
    return this.billingService.getUpcomingInvoice(
      organizationId,
    );
  }
}