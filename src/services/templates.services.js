
/**
 * Build template list with property list
 * @param {*} items
 * @returns {array} List of template
 */

async function buildTemplateList(items) {
    const result = [];
    for (const item of items) {
        let labelName = item['o:label'];
        let obj = {
            [labelName]: await buildProperties(item),
        };
        result.push(obj);
            return result;
    }
    return result;
}

   /**
 * Build property list for a given template
 * @param {*} item
 * @returns {array} List of properties
 */
async function buildProperties(item) {
    const result = [];
    const propertiesToCatch = ['o:label', 'o:comment', 'o:term','o:id'];

    for (let i = 0; i < item['o:resource_template_property'].length; i++) {
        const fetchProperties = await fetch(
            item['o:resource_template_property'][i]['o:property']['@id']
        );
        const dataProperty = await fetchProperties.json();

        // Property want to keep from a given list
        const dataPropertyKeys = Object.keys(dataProperty).filter((e) =>
            propertiesToCatch.includes(e)
        );

        // New property object to return
        let propertyObj = {};

        for (let property of dataPropertyKeys) {
            let key = property.split(':')[1]; //Keep key name without 'o:' to build new key
            propertyObj[key] = dataProperty[property];
        }

        result.push(propertyObj);
    }

    return result;
}

module.exports = { buildTemplateList };
