import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Knex } from 'knex';

import { KNEX_CONNECTION } from '../database/database.constants';
import { calculateInvoice } from './utils/billing-calculator';

@Injectable()
export class BillingService {
  constructor(
    @Inject(KNEX_CONNECTION)
    private readonly db: Knex,
  ) {}

  async getUpcomingInvoice(organizationId: number) {
    const organization = await this.db('organizations')
      .where({ id: organizationId })
      .first();

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const activeMembersResult = await this.db(
      'organization_members',
    )
      .where({
        organization_id: organizationId,
        status: 'active',
      })
      .count('id as count')
      .first();

    const activeMembers = Number(
      activeMembersResult?.count ?? 0,
    );

    const creditsResult = await this.db('credit_usage')
      .where({
        organization_id: organizationId,
      })
      .sum('amount as total')
      .first();

    const creditsUsed = Number(
      creditsResult?.total ?? 0,
    );

    const invoice = calculateInvoice({
      basePrice: Number(organization.base_price),
      includedMembers: organization.included_members,
      includedCredits: organization.included_credits,
      extraMemberPrice: Number(
        organization.extra_member_price,
      ),
      extraCreditUnitPrice: Number(
        organization.extra_credit_unit_price,
      ),
      activeMembers,
      creditsUsed,
    });

    return {
      organizationId,
      billingPeriodStart:
        organization.billing_period_start,

      activeMembers,

      creditsUsed,

      breakdown: {
        basePrice: invoice.basePrice,
        memberOverage: invoice.memberOverage,
        creditOverage: invoice.creditOverage,
      },

      total: invoice.total,
    };
  }
}