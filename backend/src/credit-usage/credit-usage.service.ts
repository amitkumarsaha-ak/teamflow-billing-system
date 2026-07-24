import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Knex } from 'knex';

import { KNEX_CONNECTION } from '../database/database.constants';
import { CreateCreditUsageDto } from './dto/create-credit-usage.dto';

@Injectable()
export class CreditUsageService {
  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly db: Knex,
  ) {}

  async create(
    organizationId: number,
    dto: CreateCreditUsageDto,
  ) {
    const organization = await this.db('organizations')
      .where({ id: organizationId })
      .first();

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const existingUsage = await this.db('credit_usage')
      .where({
        organization_id: organizationId,
        reference_id: dto.referenceId,
      })
      .first();

    if (existingUsage) {
      throw new BadRequestException(
        'Duplicate referenceId.'
      );
    }

    const [usage] = await this.db('credit_usage')
      .insert({
        organization_id: organizationId,
        amount: dto.amount,
        source: dto.source,
        reference_id: dto.referenceId,
      })
      .returning('*');

    return usage;
  }
}