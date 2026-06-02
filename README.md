# Week 2 Day 1 Assignment — JavaScript Fundamentals Drills

## Overview

This assignment covers core JavaScript fundamentals including functions, loops, arrays, objects, and string manipulation. All tasks are written in a single `index.js` file using plain JavaScript (no HTML), run with Node.js.

---

## Tasks

### Task 1 — Five Classic Functions

Five utility functions covering common programming patterns.

| Function             | Description                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `fizzBuzz(n)`        | Prints numbers 1 to n, replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", and multiples of both with "FizzBuzz" |
| `reverseString(str)` | Returns the characters of a string in reverse order                                                                            |
| `isPalindrome(str)`  | Returns true if a string reads the same forwards and backwards (case-insensitive)                                              |
| `findLargest(arr)`   | Returns the largest number in an array                                                                                         |
| `countVowels(str)`   | Returns the count of vowels in a string (case-insensitive)                                                                     |

**Sample Output**

```
fizzBuzz(15):
1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz

reverseString("Nairobi"): iboriaN
reverseString("Mombasa"): asamboM

isPalindrome("Madam"): true
isPalindrome("hello"): false

findLargest([2, 5, 6, 9, 3, 1, 8]): 9
findLargest([100, 45, 78, 23]): 100

countVowels("Jacarandamia"): 7
countVowels("JavaScript"): 3
```

---

### Task 2 — Kenyan County Object

Models Kenyan county data as JavaScript objects and formats them for display.

| Function               | Description                                                          |
| ---------------------- | -------------------------------------------------------------------- |
| `display(county)`      | Returns a formatted summary string of a county's details             |
| `borderString(county)` | Returns a sentence listing all counties that border the given county |

Two county objects were created and tested: **Nairobi** and **Mombasa**.

**Sample Output**

```
Nairobi County | Capital: Nairobi City | Population: 4,397,073 | Area: 696 km²
Mombasa County | Capital: Mombasa City | Population: 1,208,333 | Area: 229 km²

Nairobi borders Kiambu, Machakos, and Kajiado
Mombasa borders Kilifi, and Kwale
```

---

### Task 3 — Matatu Route System

Models a Nairobi matatu route network and provides query functions.

| Function                          | Description                                         |
| --------------------------------- | --------------------------------------------------- |
| `cheapestRoute(routes)`           | Returns the route with the lowest fare              |
| `routesThroughStop(routes, stop)` | Returns all routes that pass through a given stop   |
| `journeyFare(routes, routeNames)` | Calculates the total fare for a multi-route journey |

**Sample Output**

```
Cheapest: Route 14 - Westlands at KES 30
Routes through Westlands: Route 58 - Kikuyu, Route 14 - Westlands
Journey fare: KES 150
```

---

## How to Run

```bash
# Clone the repository
git clone https://github.com/your-username/week-2-day-1-assignment

# Navigate into the folder
cd week-2-day-1-assignment

# Run the file
node index.js
```

> No dependencies required. Runs on Node.js only.

---

## Key Concepts Used

- `for` loops and conditionals
- Helper functions for code reuse
- Array methods: `.map()`, `.filter()`, `.find()`, `.reduce()`, `.includes()`
- String methods: `.toLowerCase()`, `.charAt()`, `.slice()`, `.join()`
- Template literals for formatted output
- Object modelling with real Kenyan data
