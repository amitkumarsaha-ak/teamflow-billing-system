import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { InvoicesService } from './invoices.service';

@Controller('organizations/:organizationId/invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
  ) {}

  @Get()
  findAll(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,
  ) {
    return this.invoicesService.findAll(
      organizationId,
    );
  }

  @Post('generate')
  generate(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,
  ) {
    return this.invoicesService.generate(
      organizationId,
    );
  }
}