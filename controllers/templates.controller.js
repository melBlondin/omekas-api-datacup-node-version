const { dataRequest}= require('../services/templates.services');

exports.data = async(req,res) => { 
        try {
        const data = await dataRequest();
        res.json(data);
    } catch (error) {
        console.error('Unable to fetch data:', error.message);
        res.status(500).json({ error: 'Unable to fecth data' });
    }
};