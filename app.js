// app.js

// 1. Require yargs and chalk
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const chalk = require('chalk');

// 2. Configure yargs to parse --city
const argv = yargs(hideBin(process.argv))
  .option('city', {
    alias: 'c',
    type: 'string',
    demandOption: true,
    describe: 'City name to get weather for',
  })
  .help()
  .argv;

// 3. Get the city from arguments
const city = argv.city;

// 4. Simulated weather data
function getWeatherForCity(cityName) {
  const lower = cityName.toLowerCase();

  if (lower === 'new york') {
    return { temp: '72°F', condition: 'Partly cloudy', feelsLike: '75°F' };
  } else if (lower === 'st. louis' || lower === 'st louis') {
    return { temp: '80°F', condition: 'Sunny', feelsLike: '83°F' };
  } else if (lower === 'chicago') {
    return { temp: '65°F', condition: 'Windy', feelsLike: '63°F' };
  } else {
    return { temp: '70°F', condition: 'Mild', feelsLike: '70°F' };
  }
}

const weather = getWeatherForCity(city);

// 5. Display styled output with chalk
console.log(chalk.blue.bold('\nWeather Report'));
console.log(chalk.green(`City: ${city}`));
console.log(chalk.yellow(`Temperature: ${weather.temp}`));
console.log(chalk.magenta(`Condition: ${weather.condition}`));
console.log(chalk.cyan(`Feels like: ${weather.feelsLike}\n`));

/*
  === Dependency Management Notes ===

  1) What is the purpose of package.json in managing dependencies?
     - package.json stores information about the project (name, version, scripts)
       and lists all dependencies under "dependencies".
     - Tools like npm use this file to know which packages to install so
       the project can run correctly.

  2) Why should node_modules NOT be included in version control?
     - node_modules contains all installed packages and can be very large.
     - It can always be recreated by running `npm install`, so committing it
       would bloat the repo and cause unnecessary conflicts.

  3) How does `npm install` reinstall dependencies, and why is that important?
     - `npm install` reads package.json (and package-lock.json) and downloads
       all listed dependencies into node_modules.
     - In collaborative projects, this lets everyone set up the same dependencies
       from just the code and package.json, without sharing node_modules.
*/
