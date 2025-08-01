/**
 * * Fetch asyncronus data from url
 * @param {string} url
 * @returns List of template in JSON format
 */

async function fetchData(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

module.exports = {fetchData};