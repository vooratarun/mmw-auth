
exports.up = function(knex) {
	return Promise.all([
		knex.schema.createTable('users_invitation', function(table){
		table.string('mobile_number');
		table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
		})
	])
};

exports.down = function(knex) {
	return Promise.all([
		knex.schema.dropTable('users_invitation')
	])
};
