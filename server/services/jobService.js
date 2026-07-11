const axios = require("axios");

const getInternships = async (skills) => {
  try {

    const query = skills.join(" ");

    const response = await axios.get(
      "https://jsearch.p.rapidapi.com/search",
      {
        params: {
          query: `${query} Internship India`,
          page: "1",
          num_pages: "1"
        },
        headers: {
          "X-RapidAPI-Key": "72510ea7cemsh1b073f5b41fa837p1ac717jsnaf14129be160",
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
        }
      }
    );

    return response.data.data;

  } catch (err) {

    console.log(err.message);

    return [];

  }
};

module.exports = {
  getInternships,
};