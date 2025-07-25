const { fetchDataTemplate}= require('../services/templates.services');
/**
 * Method GET
 * @param {*} req
 */

//const getTemplate = async(req,res) => 
    exports.getTemplate = async(req,res) => { 
    const data = await fetchDataTemplate(
        'https://omekas.datacup.io/api/resource_templates'
    );
    res.status(200).json(data);
};


