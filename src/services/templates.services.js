
/**
 * * Fetch asyncronus data from url
 * @param {string} url
 * @returns data in JSON format
 */

async function fetchDataTemplate(url) {
    const response = await fetch(url);
    const data = await response.json();
    dataEdit(data);
    return data;
}

/**
 * For each resource_template_property, build the properties array 
 * @param {json} items 
 * @returns an  array with "o:label" as key and properties as values
 */
function dataEdit(items){
    let result = [];
    for (const item of items) {
        result[item["o:label"]]=tableEdit(items)   

    }
    console.log(result);
    return result;
    }


/**
 * Sort all properties in array and loop over its length to get all properties 
 * in an array  which will be push in the main array
 * use "data[i]["o:property"]["@id"]" which is the url leading to the features of the property
 * @param {json} items 
 * @returns the table of properties get from the function getProperty
 */
    function tableEdit(items){
            let result = [];
            
            i=0;
            let data = items[i]["o:resource_template_property"];
           
            for (let i=0; i<data.length; i++){
                             //result[i]=data[i]["o:property"]["@id"];
                            const property=readTable(data[i]["o:property"]["@id"]);
                            property.then((res)=> {getProperty(res)
                            });
             }
            
    return result;
    }

    /**Convert data from an url in json data
     * 
     * @param {string} url 
     * @returns json
     */
    async function readTable(url){
                const response = await fetch(url);
                const property = await response.json(); 
                return property;
    }

    /**
     * Builds the properties array
     * @param {json} datas 
     * @returns array of properties
     */
    function getProperty(datas){
           let result = [];
            result["propriété"]=datas["o:label"];
            result["id"]=datas["o:id"];
            result["comment"]=datas["o:comment"];
            result["urlVocabulary"]=datas["o:vocabulary"]["@id"];

            return result;
    }


module.exports = { fetchDataTemplate };
