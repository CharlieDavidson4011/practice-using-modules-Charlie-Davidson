const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

const argv = yargs(hideBin(process.argv))
    .option("city", {
        describe: "City to fetch weather for",
        type: "string",
        demandOption: true,
    })
    .argv;

const weatherData = {
    "New York": "Sunny, 75°F",
    Chicago: "Windy, 60°F",
    Miami: "Humid, 85°F",
    Denver: "Snowy, 30°F",
};

const city = argv.city;
const weather = weatherData[city] || "No weather data available for this city.";

console.log("City entered:", city);
console.log("Weather:", weather);