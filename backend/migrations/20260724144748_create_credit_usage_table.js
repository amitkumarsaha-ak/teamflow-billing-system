/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("credit_usage", (table) => {
    table.increments("id").primary();

    table
      .integer("organization_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("organizations")
      .onDelete("CASCADE");

    table.integer("amount").notNullable();

    table.string("source", 100).notNullable();

    table.string("reference_id", 255).notNullable();

    table.timestamp("created_at").defaultTo(knex.fn.now());

    table.unique(
      ["organization_id", "reference_id"],
      "credit_usage_org_reference_unique"
    );
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("credit_usage");
};