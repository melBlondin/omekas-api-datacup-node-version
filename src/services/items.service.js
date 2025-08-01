/**
 * Build template list with property list
 * @param {*} items
 * @returns {array} List of template
 */

async function buildItemsList(items,nbItems) {

    const result = [];
    const propertiesToCatch = ['o:id','o:title', 'dcterms:creator', 'o:dcterms:abstract'];

   // /items?page=15
        for (const item of items) {
            for(let i=0;i<nbItems;i++){

            // Property to keep from a given list
                const itemsPropertyKeys = Object.keys(items).filter((e) =>
                propertiesToCatch.includes(e)
                );

            // New property object to return
            let propertyObj = {};

            for (let property of itemsPropertyKeys) {
            let key = property.split(':')[1]; //Keep key name without 'o:' to build new key
            propertyObj[key] = items[property];
            }

            result.push(propertyObj);
             }
            }

    return result;
}

module.exports = { buildItemsList };