exports.up = function(knex) {
    return knex.schema.alterTable('user_logins', table => {
      table.timestamp('login_at').nullable().defaultTo(null).alter();
      table.timestamp('open_at').nullable();
    })
  };
  
  exports.down = function(knex) {
    return knex.schema.table('user_logins', table => {
		table.timestamp('login_at').notNullable().defaultTo(knex.fn.now()).alter();
      table.dropColumn('open_at');
    })
  };