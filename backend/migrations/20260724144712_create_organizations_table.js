/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("organizations", (table) => {
    table.increments("id").primary();

    table.string("name", 255).notNullable();

    table.decimal("base_price", 10, 2).notNullable();

    table.integer("included_members").notNullable();

    table.integer("included_credits").notNullable();

    table.decimal("extra_member_price", 10, 2).notNullable();

    table.decimal("extra_credit_unit_price", 10, 2).notNullable();

    table.date("billing_period_start").notNullable();

    table.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("organizations");
};