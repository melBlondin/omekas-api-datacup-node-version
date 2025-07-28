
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
    let result = [];
    for (const item of items) {
        result[item["o:label"]]=tableEdit(items)   

    }
    console.log(result);
    return result;
    }



    function tableEdit(items){
            let result = [];
            
            i=0;
            let data = items[i]["o:resource_template_property"];
           
            for (let i=0; i<data.length; i++){
                             //result[i]=data[i]["o:property"]["@id"];
                            const property=readTable(data[i]["o:property"]["@id"]);
                            property.then((res)=> {console.log(getProperty(res))
                            });
             }
            
    return result;
    }


    async function readTable(datas){
                const response = await fetch(datas);
                const property = await response.json(); 
                return property;
    }

    function getProperty(datas){
           let result = [];
            result["propriété"]=datas["o:label"];
            result["id"]=datas["o:id"];
            result["comment"]=datas["o:comment"];
            result["urlVocabulary"]=datas["o:vocabulary"]["@id"];

            return result;
    }


module.exports = { fetchDataTemplate };
