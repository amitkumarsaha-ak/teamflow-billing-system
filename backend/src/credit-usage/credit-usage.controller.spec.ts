import { Test, TestingModule } from '@nestjs/testing';
import { CreditUsageController } from './credit-usage.controller';

describe('CreditUsageController', () => {
  let controller: CreditUsageController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CreditUsageController],
    }).compile();

    controller = module.get<CreditUsageController>(CreditUsageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
