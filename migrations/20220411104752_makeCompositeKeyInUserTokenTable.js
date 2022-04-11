
exports.up = function(knex) {
	return Promise.all([
		knex.schema.table('users_tokens', function(table){
			table.unique(['user_id', 'device_id']);
		})
	])
};

exports.down = function(knex) {
	knex.schema.table('users_tokens', function(table){
		table.dropUnique('device_id');
	})
};
