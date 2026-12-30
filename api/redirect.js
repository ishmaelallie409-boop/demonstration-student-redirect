// Demonstration School — short URL redirect to its Apps Script Student Portal
// Replace the URL below with Demonstration's real /exec Web App URL.

const TARGET = "https://script.google.com/a/*/macros/s/AKfycbzX9sfgjqgHXGSsGmeHcOVw5l8HSCS5-dS18mcmhF1iw6Rw7NTK_aSN6_pkttiAm2q8rg/exec";

module.exports = (req, res) => {
  res.writeHead(302, { Location: TARGET });
  res.end();
};
