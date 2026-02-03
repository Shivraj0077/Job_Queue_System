const { default : Redis } = require("ioredis");

const redis = Redis();

module.exports = { redis };