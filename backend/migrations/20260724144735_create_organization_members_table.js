/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("organization_members", (table) => {
    table.increments("id").primary();

    table
      .integer("organization_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("organizations")
      .onDelete("CASCADE");

    table.string("name", 255).notNullable();

    table.string("email", 255).notNullable();

    table
      .enu("status", ["active", "inactive"], {
        useNative: true,
        enumName: "member_status",
      })
      .notNullable()
      .defaultTo("active");

    table.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("organization_members");

  await knex.raw("DROP TYPE IF EXISTS member_status");
};