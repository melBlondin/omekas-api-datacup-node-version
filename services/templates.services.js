
/**
 * Send the data request
 * @returns {JSON} data in json format
 */
async function dataRequest() {
    const omekasTemplatesUrl = "https://omekas.datacup.io/api/resource_templates";
    var request = new XMLHttpRequest();
    request.open("GET", omekasTemplatesUrl);
    request.responseType = "json";
    request.send();
    request.onload = function () {
    var omekasTemplates = request.response;
        populateHeader(omekasTemplates);
        showHeroes(omekasTemplates);
}
    return omekasTemplates;
}

module.exports = { dataRequest };