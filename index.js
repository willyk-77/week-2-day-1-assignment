// ============================================================
// SHARED DATA
// ============================================================

const routes = [
  {
    name: "Route 11 - Eastleigh",
    fare: 50,
    stops: ["CBD", "Pangani", "Eastleigh", "Mathare"],
  },
  {
    name: "Route 23 - Langata",
    fare: 80,
    stops: ["CBD", "Uhuru Gardens", "Langata", "Karen"],
  },
  {
    name: "Route 33 - Rongai",
    fare: 100,
    stops: ["CBD", "Langata", "Ongata Rongai", "Rimpa"],
  },
  {
    name: "Route 34 - South B",
    fare: 40,
    stops: ["CBD", "South B", "South C", "Nairobi West"],
  },
  {
    name: "Route 44 - Buruburu",
    fare: 50,
    stops: ["CBD", "Jogoo Road", "Hamza", "Buruburu"],
  },
  {
    name: "Route 46 - Donholm",
    fare: 60,
    stops: ["CBD", "Jogoo Road", "Donholm", "Kayole"],
  },
  {
    name: "Route 58 - Kikuyu",
    fare: 120,
    stops: ["CBD", "Westlands", "Kinoo", "Kikuyu"],
  },
  {
    name: "Route 100 - Githurai",
    fare: 70,
    stops: ["CBD", "Thika Road", "Roysambu", "Githurai"],
  },
  {
    name: "Route 125 - Thika",
    fare: 200,
    stops: ["CBD", "Thika Road", "Ruiru", "Juja", "Thika"],
  },
  {
    name: "Route 14 - Westlands",
    fare: 30,
    stops: ["CBD", "University Way", "Museum Hill", "Westlands"],
  },
];

const nairobi = {
  name: "Nairobi",
  capital: "Nairobi City",
  population: 4397073,
  area: 696,
  borders: ["Kiambu", "Machakos", "Kajiado"],
};

const mombasa = {
  name: "Mombasa",
  capital: "Mombasa City",
  population: 1208333,
  area: 229,
  borders: ["Kilifi", "Kwale"],
};

// ============================================================
// SHARED HELPER FUNCTIONS
// ============================================================

function getStringLength(str) {
  return str.length;
}

function getEachCharacterInString(str) {
  let concString = "";
  for (let i = getStringLength(str) - 1; i >= 0; i--) {
    concString = concString + str[i];
  }
  return concString;
}

function reverseString(str) {
  return getEachCharacterInString(str);
}

function isMultipleOf3(i) {
  return i % 3 === 0;
}

function isMultipleOf5(i) {
  return i % 5 === 0;
}

function isMultipleOf5and3(i) {
  return i % 5 === 0 && i % 3 === 0;
}

function findBigger(a, b) {
  return a > b ? a : b;
}

// ============================================================
// TASK 1
// ============================================================

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    let result;
    if (isMultipleOf5and3(i)) {
      result = "FizzBuzz";
    } else if (isMultipleOf3(i)) {
      result = "Fizz";
    } else if (isMultipleOf5(i)) {
      result = "Buzz";
    } else {
      result = i;
    }
    console.log(result);
  }
}

fizzBuzz(15);
fizzBuzz(20);

function isPalindrome(str) {
  let myString = str.toLowerCase();
  let reversedString = reverseString(myString);
  let result = myString === reversedString;
  return result;
}

console.log(reverseString("Nairobi"));
console.log(reverseString("Mombasa"));

console.log(isPalindrome("Madam"));
console.log(isPalindrome("hello"));

function findLargest(arr) {
  let theMax = arr[0];
  for (let i = 1; i < arr.length; i++) {
    theMax = findBigger(theMax, arr[i]);
  }
  return theMax;
}

console.log(findLargest([2, 5, 6, 9, 3, 1, 8]));
console.log(findLargest([100, 45, 78, 23]));

function countVowels(str) {
  let vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  let lowerStr = str.toLowerCase();
  for (let i = 0; i < lowerStr.length; i++) {
    for (let x = 0; x < vowels.length; x++) {
      lowerStr.charAt(i) === vowels[x] ? count++ : count;
    }
  }
  return count;
}

console.log(countVowels("Jacarandamia"));
console.log(countVowels("JavaScript"));

// ============================================================
// TASK 2
// ============================================================

const display = (county) => {
  return `${county.name} County | Capital: ${county.capital} | Population: ${county.population.toLocaleString()} | Area: ${county.area} km\u00B2`;
};

function borderString(county) {
  let borders = county.borders;
  let allButLast = borders.slice(0, -1).join(", ");
  let last = borders[borders.length - 1];
  return `${county.name} borders ${allButLast}, and ${last}`;
}

console.log(display(nairobi));
console.log(display(mombasa));

console.log(borderString(nairobi));
console.log(borderString(mombasa));

// ============================================================
// TASK 3
// ============================================================

function cheapestRoute(routes) {
  let allFares = routes.map((route) => route.fare);
  let cheapestFare = Math.min(...allFares);
  let cheapest = routes.find((route) => route.fare === cheapestFare);
  return `Cheapest: ${cheapest.name} at KES ${cheapest.fare}`;
}

function routesThroughStop(routes, stop) {
  let matched = routes.filter((route) => route.stops.includes(stop));
  let names = matched.map((route) => route.name).join(", ");
  return `Routes through ${stop}: ${names}`;
}

function journeyFare(routes, routeNames) {
  let matchedRoutes = routes.filter((route) => routeNames.includes(route.name));
  let fareAmt = matchedRoutes.reduce((acc, route) => acc + route.fare, 0);
  return `Journey fare: KES ${fareAmt}`;
}

console.log(cheapestRoute(routes));
console.log(routesThroughStop(routes, "Westlands"));
console.log(journeyFare(routes, ["Route 14 - Westlands", "Route 58 - Kikuyu"]));
