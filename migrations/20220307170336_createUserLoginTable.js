
exports.up = function(knex) {
	return Promise.all([
		knex.schema.createTable('user_logins', function(table){
		table.uuid('id').primary().notNullable().defaultTo(knex.raw('uuid_generate_v4()'));
		table.uuid('user_id').references('id').inTable('users');
		table.timestamp("login_at").notNullable().defaultTo(knex.fn.now());
		})
	])
};
  
exports.down = function(knex) {
	return Promise.all([
		knex.schema.dropTable('user_logins')
	])
};
  