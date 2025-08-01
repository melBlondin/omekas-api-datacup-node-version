const { connectDb } = require('../core/DbConnect');
const { createTable, addData, getData, dropTable } = require('../entities/templates');
const { fetchData } = require('../services/data.service');
const {buildTemplateList} = require('../services/templates.services');
/**
 * Method GET
 * @param {*} req
 */

//const getTemplate = async(req,res) => 
    exports.getTemplate = async(req,res) => { 
    const data = await fetchData(
        'https://omekas.datacup.io/api/resource_templates'
    );
    result = await buildTemplateList(data);
    //template_tb = await template_tblInit(result,db);
    //show_db = await getDb(db);
    res.status(200).json(result);
    db=connectDb();
    createTable(db);
    await addData(result,db);
    await getData(db);
    //dropTable()
};


