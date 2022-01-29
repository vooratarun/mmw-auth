
exports.up = function(knex) {
  return knex.schema.table ('users', function(table) {
    table.renameColumn('token', 'device_token')
  })
};

exports.down = function(knex) {
  return knex.schema.table ('users', function(table) {
    table.renameColumn('device_token', 'token')
  })
};
