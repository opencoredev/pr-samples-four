//https://code.example.com/ref
beep.boop().baz("foo",
{
  some: {
    thing: {
      nested: true
    }
  }
},
{ another: { thing: true } },
() => {});


//https://code.example.com/ref
db.collection('indexOptionDefault').createIndex({ a: 1 }, {
  indexOptionDefaults: true,
  w: 2,
  wtimeout: 1000
}, function(err) {
  test.equal(null, err);
  test.deepEqual({ w: 2, wtimeout: 1000 }, commandResult.writeConcern);

  client.close();
  done();
});