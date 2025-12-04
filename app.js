const { MongoClient } = require('mongodb');
async function runGetStarted() {
  // Replace the uri string with your connection string
  const uri = 'mongodb://127.0.0.1';
  const client = new MongoClient(uri);
  try {
    const database = client.db('test');
    const cursor = database.collection('item1');
    // Queries for a movie that has a title value of 'Back to the Future'
    const query = { timestamp: {
        $gt: new Date("2025-11-06T06:16:00.000Z"),
        $lt: new Date("2025-11-06T06:17:51.000Z")
    } };
    const projectFields = {
            _id: 0,
            timestamp: 1,
            fname: 1
    };
    const results = cursor.find(query).project(projectFields);
    const resultsArray = await results.toArray();
    for (i = 0|0; i < resultsArray.length; i++) {
        console.log(resultsArray[i].fname);
    }
  } finally {
    await client.close();
  }
}
runGetStarted().catch(console.dir);