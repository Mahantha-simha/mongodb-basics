// const MongoClient =require("mongodb").MongoClient;
// const  assert = require("assert");

// //connction url
// const url ='mongodb://localhost:27017';

// //data base name 
// const dbname='myproject';

// //create mongo db client
// const client =new MongoClient(url);

// //use connect function to connect server
// client.connect (function(err){
//     assert.equal(null,err);
//     console.log("connected successully to a server");

//     const db = client.db(dbname);
//     client.close();
// })
const { MongoClient } = require('mongodb');
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url,{useNewUrlParser:true});

// Database Name


async function main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log('Connected successfully to server');
    const database = client.db("new");
    const collection = database.collection('tables1');

    // the following code examples can be pasted here...
    const insertResult = await collection.insertMany([
        {
            id: 1,
            name: "apple",
            price: 4
        },
        {
            id: 2,
            name: "orange",
            price: 40
        },
        {
            a: 3,
            name: "banana",
            price: 100
        }
    ]);
     const findResult = await collection.find().toArray();//to console the data
       console.log('Found documents =>', findResult);

    console.log('Inserted documents =>', insertResult);//for ackmowledged to data
    return 'done.';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());