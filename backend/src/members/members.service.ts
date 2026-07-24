import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Knex } from 'knex';

import { KNEX_CONNECTION } from '../database/database.constants';
import { CreateMemberDto } from './dto/create-member.dto';

@Injectable()
export class MembersService {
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

    return this.db('organization_members')
      .where({
        organization_id: organizationId,
      })
      .orderBy('id', 'asc');
  }

  async create(
    organizationId: number,
    dto: CreateMemberDto,
  ) {
    const organization = await this.db('organizations')
      .where({ id: organizationId })
      .first();

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const existingMember = await this.db('organization_members')
      .where({
        organization_id: organizationId,
        email: dto.email,
      })
      .first();

    if (existingMember) {
      throw new BadRequestException(
        'Member with this email already exists.',
      );
    }

    const [member] = await this.db('organization_members')
      .insert({
        organization_id: organizationId,
        name: dto.name,
        email: dto.email,
        status: dto.status ?? 'active',
      })
      .returning('*');

    return member;
  }
}