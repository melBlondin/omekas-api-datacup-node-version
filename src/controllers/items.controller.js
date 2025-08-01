const { fetchData}= require('../services/data.service');
const { buildItemsList } = require('../services/items.service');

/**
 * Method GET
 * @param {*} req
 */

//const getItem = async(req,res) => 
    exports.getItem = async(req,res) => { 
    const data = await fetchData(
        'https://omekas.datacup.io/api/items'
    );
    const nbItems = 2;//await fetch('https://omekas.datacup.io/api/infos/items').json();
    result = await buildItemsList(data, nbItems);
    res.status(200).json(data);
};


