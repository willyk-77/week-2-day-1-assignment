// .........................TASK 2...Function 1&2 (Display County and Format population) ..............................
const county = {
  name: "Nairobi",
  capital: "Nairobi City",
  population: 4397073,
  area: 696,
  borders: ["Kiambu", "Machakos", "Kajiado"],
};

const display = (county) => {
  return `${county.name} country | Capital: ${county.capital} | Population: ${county.population.toLocaleString()} | Area: ${county.area} km\u00B2`;
};

console.log(`Population : ${county.population.toLocaleString()}`);
console.log(display(county));


// ..........................TASK 2 Function 3 (Border String)...............................................
const county = {
  name: "Nairobi",
  capital: "Nairobi City",
  population: 4397073,
  area: 696,
  borders: ["Kiambu", "Machakos", "Kajiado"],
};

function borderString(county) {
  let borders = county.borders; // ✅ already an array, use directly
  let countyDescription = `${county.name} borders ${borders[0]}, ${borders[1]}, and ${borders[2]}`;
  return countyDescription;
}

console.log(borderString(county));

