import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { MembersService } from './members.service';

@Controller('organizations/:organizationId/members')
export class MembersController {
  constructor(
    private readonly membersService: MembersService,
  ) {}

  @Get()
  findAll(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,
  ) {
    return this.membersService.findAll(organizationId);
  }

  @Post()
  create(
    @Param('organizationId', ParseIntPipe)
    organizationId: number,

    @Body()
    createMemberDto: CreateMemberDto,
  ) {
    return this.membersService.create(
      organizationId,
      createMemberDto,
    );
  }
}