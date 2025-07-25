/**
 * Fetch ayncronus data from url
 * @param {string} url
 */
async function fetchDataTemplate(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

module.exports = { fetchDataTemplate };
