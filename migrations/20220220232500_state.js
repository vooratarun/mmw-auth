
exports.up = function(knex) {
  return Promise.all([
  knex.schema.createTable('states', function(table){
    table.uuid('id').primary().notNullable().defaultTo(knex.raw('uuid_generate_v4()'));
    table.string('name');
    table.timestamps(true, true);
  })
])
};

exports.down = function(knex) {
  return Promise.all([
  knex.schema.dropTable('states')
])
};
