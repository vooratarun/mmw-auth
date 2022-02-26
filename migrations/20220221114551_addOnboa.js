exports.up = function(knex) {
    return knex.schema.table('users', table => {
      table.uuid('state_id').references('id').inTable('states');
      table.boolean('show_onboarding').defaultTo(true);
    })
  };
  
  exports.down = function(knex) {
    return knex.schema.table('users', table => {
      table.dropColumn('state_id');
      table.dropColumn('show_onboarding');
    })
  };