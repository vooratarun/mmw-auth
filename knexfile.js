// Update with your config settings.

module.exports = {

  development: {
    client: 'postgresql',
    connection: {
      host     : '127.0.0.1',
      user     : 'postgres',
      password : 'Manoj@123',
      database : 'mmw',
      charset  : 'utf8',
      insecureAuth : true
    }
  },
  test: {
    client: 'pg',
    connection: {
      host     : '127.0.0.1',
      user     : 'test',
      password : '******',
      database : 'test_db',
      charset  : 'utf8',
      insecureAuth : true
    }
  },

  staging: {
    client: 'postgresql',
    connection: {
      host  : "mmw-stage.cbkjocshpc2a.ap-south-1.rds.amazonaws.com",
      database: 'mmw',
      user:     'postgres',
      password: '2v2g6UffqnxArNdRTl8x'
    },
    pool: {
      min: 2,
      max: 10
    }
  },

  production: {
    client: 'postgresql',
    connection: {
      host: '34.93.214.114',
      database: 'mmw',
      user:     'postgres',
      password: 'akc49HejLNo6Iafc'
    },
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      tableName: 'knex_migrations'
    }
  }

};
