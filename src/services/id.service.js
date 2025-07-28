const { createHash } = require('crypto');

// TODO: reflechir a une strategie basé sur les session de express
// https://www.npmjs.com/package/express-session

/**
 * create an id using both the time and a random integer between 0 and 88888888
 * @returns {string} the id in hexadecimal
 */
function createId() {
    let random = '';
    for (let i = 0; i < 8; i++) {
        random += Math.floor(Math.random() * 9).toString();
    }
    const id = Date.now() + random;
    return createHash('sha256').update(id).digest('hex');
}

module.exports = { createId };
