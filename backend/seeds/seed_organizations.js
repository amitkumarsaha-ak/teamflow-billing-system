/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("organizations").del();

  await knex("organizations").insert([
    {
      id: 1,
      name: "Acme Inc.",
      base_price: 99.00,
      included_members: 5,
      included_credits: 10000,
      extra_member_price: 10.00,
      extra_credit_unit_price: 2.00,
      billing_period_start: "2026-07-12",
    },
  ]);
};