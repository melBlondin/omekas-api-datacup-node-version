const { createId } = require('./id.service');

let apps = null;

/**
 * create an environment using global constantes sessionId and apps
 * @returns {object} the environment
 */
async function createEnv() {
    const env = {};
    env['id'] = createId();
    env['version'] = '';
    env['nom'] = '';
    env['apps'] = apps;
    return env;
}

module.exports = { createEnv };
