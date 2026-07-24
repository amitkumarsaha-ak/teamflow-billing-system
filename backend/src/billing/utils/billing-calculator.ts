export interface BillingInput {
  basePrice: number;
  includedMembers: number;
  includedCredits: number;
  extraMemberPrice: number;
  extraCreditUnitPrice: number;
  activeMembers: number;
  creditsUsed: number;
}

export interface BillingResult {
  basePrice: number;
  memberOverage: number;
  creditOverage: number;
  total: number;
}

export function calculateInvoice(
  input: BillingInput,
): BillingResult {
  const extraMembers = Math.max(
    0,
    input.activeMembers - input.includedMembers,
  );

  const memberOverage =
    extraMembers * input.extraMemberPrice;

  const extraCredits = Math.max(
    0,
    input.creditsUsed - input.includedCredits,
  );

  const creditUnits = Math.ceil(extraCredits / 1000);

  const creditOverage =
    creditUnits * input.extraCreditUnitPrice;

  const total =
    input.basePrice +
    memberOverage +
    creditOverage;

  return {
    basePrice: input.basePrice,
    memberOverage,
    creditOverage,
    total,
  };
}