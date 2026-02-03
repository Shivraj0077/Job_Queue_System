const { default : Redis } = require("ioredis");

const redis = Redis();

module.exports = { redis };

//instantiating a Redis client where redis is the instance of the object
//also exporting it to use in producer.js and worker.js