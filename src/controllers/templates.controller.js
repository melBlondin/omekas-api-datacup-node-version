const { fetchDataTemplate } = require('../services/templates.service');

const getTemplate = async (req, res) => {
    const data = await fetchDataTemplate('https://omekas.datacup.io/api/resource_templates');
    res.status(200).json(data);
}

module.exports = { getTemplate };