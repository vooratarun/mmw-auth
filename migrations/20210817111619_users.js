
exports.up = function(knex) {
    return Promise.all([
		knex.schema.createTable('users', function(table){
			table.uuid('id').primary().notNullable().defaultTo(knex.raw('uuid_generate_v1()'));
			table.string('name');
			table.string('username').unique().notNull();
			table.string('email');
			table.string('mobile_no');
			table.string('token');
			table.boolean('email_verified');
			table.boolean('mobile_verified');
			table.string('last_login_at');
			table.boolean('login_count');
			table.boolean('last_logout_at');
			table.timestamps(true, true);
		})
	])
};

exports.down = function(knex) {
    return Promise.all([
		knex.schema.dropTable('users')
	])
};
