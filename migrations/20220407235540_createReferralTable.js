
exports.up = function(knex) {
	return Promise.all([
		knex.schema.createTable('referrals', function(table){
			table.uuid('id').primary().notNullable().defaultTo(knex.raw('uuid_generate_v4()'));
			table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
			table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
			table.string('referral_id').references('id').inTable('users');
			table.string('user_id').references('id').inTable('users');
			table.string('user_status');
			table.boolean('deleted').defaultTo(false);
			table.integer('user_credits').defaultTo(0);
			table.integer('referral_credits').defaultTo(0);
		}),
		knex.schema.alterTable('users', function (table) {
			table.string('referral_key');
		})
	])
};

exports.down = function(knex) {
	return Promise.all([
		knex.schema.dropTable('referral'),
		knex.schema.alterTable('users', function (table) {
			table.dropColumn('referred_by');
			table.dropColumn('referral_status');
		})
	])
};
