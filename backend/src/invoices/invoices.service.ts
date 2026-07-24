import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Knex } from 'knex';

import { KNEX_CONNECTION } from '../database/database.constants';
import { calculateInvoice } from '../billing/utils/billing-calculator';

@Injectable()
export class InvoicesService {
  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly db: Knex,
  ) {}

  async findAll(organizationId: number) {
    const organization = await this.db('organizations')
      .where({ id: organizationId })
      .first();

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return this.db('invoices')
      .where({
        organization_id: organizationId,
      })
      .orderBy('billing_period_start', 'desc');
  }

  async generate(organizationId: number) {
    const organization = await this.db('organizations')
      .where({ id: organizationId })
      .first();

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const existingInvoice = await this.db('invoices')
      .where({
        organization_id: organizationId,
        billing_period_start: organization.billing_period_start,
      })
      .first();

    if (existingInvoice) {
      throw new BadRequestException(
        'Invoice already generated for this billing period.',
      );
    }

    const activeMembersResult = await this.db('organization_members')
      .where({
        organization_id: organizationId,
        status: 'active',
      })
      .count('id as count')
      .first();

    const activeMembers = Number(activeMembersResult?.count ?? 0);

    const creditsResult = await this.db('credit_usage')
      .where({
        organization_id: organizationId,
      })
      .sum('amount as total')
      .first();

    const creditsUsed = Number(creditsResult?.total ?? 0);

    const result = calculateInvoice({
      basePrice: Number(organization.base_price),
      includedMembers: organization.included_members,
      includedCredits: organization.included_credits,
      extraMemberPrice: Number(organization.extra_member_price),
      extraCreditUnitPrice: Number(
        organization.extra_credit_unit_price,
      ),
      activeMembers,
      creditsUsed,
    });

    const [invoice] = await this.db('invoices')
      .insert({
        organization_id: organizationId,
        billing_period_start:
          organization.billing_period_start,
        billing_period_end:
          organization.billing_period_start,
        total: result.total,
        breakdown: {
          basePrice: result.basePrice,
          memberOverage: result.memberOverage,
          creditOverage: result.creditOverage,
        },
      })
      .returning('*');

    console.log(
      `Invoice email would be sent to organization ${organizationId}`,
    );

    return invoice;
  }
}