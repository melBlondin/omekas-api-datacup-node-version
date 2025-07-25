/**
 * Fetch ayncronus data from url
 * @param {string} url
 */
async function fetchDataTemplate(url) {
    const response = await fetch(url);
    console.log(response);
    const data = await response.json();
    console.log(data);
}

module.exports = { fetchDataTemplate };
