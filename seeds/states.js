
exports.seed = function(knex) {
    // Deletes ALL existing entries
    return knex('states').del()
      .then(function () {
        // Inserts seed entries
        return knex('states').insert([
          {id: "a958cb09-cb76-4bab-8e6c-a0b52875cfa6", name: 'ANDHRA PRASESH'},
          {id: "99bcfecc-7aa6-4ad4-96e8-365d6bc82200", name: 'MADHYA PRASESH'},
          {id: "02503d00-0bf5-4184-bda2-00e098669a04", name: 'UTTAR PRADESH'}
        ]);
      });
  };
