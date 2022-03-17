
exports.up = function(knex) {
	return Promise.all([
		knex.schema.createTable('users_tokens', function(table){
		table.uuid('id').primary().notNullable().defaultTo(knex.raw('uuid_generate_v4()'));
		table.uuid('user_id').references('id').inTable('users');
		table.string('token');
		table.string('device_id');
		})
	])
};
  
exports.down = function(knex) {
	return Promise.all([
		knex.schema.dropTable('users_tokens')
	])
};
  