import { MongoClient } from "mongodb";
import { dbName } from "../data/db-config.js";

async function createConnectionToCollection(collName) {
    const client = new MongoClient("mongodb://localhost:27017/main");
    let collection;
    try {
        const db = client.db(dbName);
        collection = db.collection(collName);
    } catch(err) {
        console.error(err);
    }
    return collection;
}

async function update(collName, filter, query) {
    const collection = await createConnectionToCollection(collName);
    try {
        await collection.updateOne(filter, { $set: query }, { upsert: true });
    } catch(err) {
        console.error(err);
    }
}

async function find(collName, filter, retCursor) {
    const collection = await createConnectionToCollection(collName);
    let data;
    try {
        data = collection.find(filter);
    } catch(err) {
        console.error(err);
    }
    if (!retCursor) {
        return (await data.toArray()).at(0);
    }
    return data;
}

async function sortFind(collName) {

}

async function remove(collName, filter) {
    const collection = await createConnectionToCollection(collName);
    try {
        await collection.deleteOne(filter);
    } catch(err) {
        console.error(err);
    }
}

export default { update, find, remove };
