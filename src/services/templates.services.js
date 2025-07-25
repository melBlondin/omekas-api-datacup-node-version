
/**
 * * Fetch ayncronus data from url
 * @param {string} url
 * @returns data in JSON format
 */

async function fetchDataTemplate(url) {
    const response = await fetch(url);
    const data = await response.json();
    dataEdit(data);
    return data;
}

function dataEdit(items){
    var labelsTable=labelEdit(items);
    var dataTable = tableEdit(items);
    var propertiesTable = propertiesEdit(dataTable);

    console.log(propertiesTable);
    }
    
    

    // let result = [];
    //     for (const item of items) {
    //         let content = item;
    //         result.push(JSON.parse(content));
    //     }


    function labelEdit(items){
            let result = [];
    let i=0;
    for (const item of items) {
        result[i]=item["o:label"]
        i++;
    }
    return result;
    }

    function tableEdit(items){
            let result = [];
 
        for (let i=0; i<12;i++){
            for (const item of items) {
                result[i]=item["o:resource_template_property"][i]["o:property"]["@id"]; //[o:resource_template_property][1][o:property]o:local_name
            }
        }
    return result;
    }

    function propertiesEdit(dataTable){
            let result = [];
            i=0;
 
            for (const data of dataTable) {
                const dataProperties=getProperty(data);
                for ( const dataproperty of dataProperties){
                    result[i]=dataproperty["o:local_name"];
                }
                    i++;
            }
        
    return result;
    }


    async function getProperty(data){
                const response = await fetch(data);
                const property = await response.json(); 
                return property  
    }


module.exports = { fetchDataTemplate };
