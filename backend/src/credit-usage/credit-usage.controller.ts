import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { CreateCreditUsageDto } from './dto/create-credit-usage.dto';
import { CreditUsageService } from './credit-usage.service';

@Controller('organizations/:organizationId/credit-usage')
export class CreditUsageController {
  constructor(
    private readonly creditUsageService: CreditUsageService,
  ) {}

  @Post()
  create(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,

    @Body()
    dto: CreateCreditUsageDto,
  ) {
    return this.creditUsageService.create(
      organizationId,
      dto,
    );
  }
}