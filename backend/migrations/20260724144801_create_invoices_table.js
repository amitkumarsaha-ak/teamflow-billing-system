/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("invoices", (table) => {
    table.increments("id").primary();

    table
      .integer("organization_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("organizations")
      .onDelete("CASCADE");

    table.date("billing_period_start").notNullable();

    table.date("billing_period_end").notNullable();

    table.decimal("total", 10, 2).notNullable();

    table.jsonb("breakdown").notNullable();

    table.timestamps(true, true);

    table.unique(
      [
        "organization_id",
        "billing_period_start",
        "billing_period_end",
      ],
      "invoice_organization_period_unique"
    );
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("invoices");
};