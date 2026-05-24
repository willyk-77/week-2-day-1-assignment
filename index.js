// ***************************** Task 1 - Function 1 FizzBuzz ************************************//
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    let result = null;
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
//How to check if a number is a multiple of 3
function isMultipleOf3(i) {
  let result = i % 3 === 0 ? true : false;
  return result;
}
//How to check if a number is a multiple of 5
function isMultipleOf5(i) {
  let result = i % 5 === 0 ? true : false;
  return result;
}
//How to check if a number is a multiple of both 3 and 5
function isMultipleOf5and3(i) {
  let result = i % 5 === 0 && i % 3 === 0 ? true : false;
  return result;
}

fizzBuzz(100);

// *****************************Task 1 Function 2 Reverse String ************************************//

function reverseString(str) {
  return getEachCharacterInString(str);
}

// Get the number of characters in the string
function getStringLength(str) {
  let length = str.length;
  return length;
}

//Get the index of each character in the string and put it in concString
function getEachCharacterInString(str) {
  let concString = "";
  for (let i = getStringLength(str) - 1; i >= 0; i--) {
    concString = concString + str[i];
  }
  return concString;
}

// call the reverseString() function
console.log(reverseString("Nairobi"));

// ***************************** Task 1 Function 3 (isPalindrome) ************************************//

function isPalindrome(str) {
  let myString = String(str).toLowerCase();
  let reversedString = reverseString(myString);
  let isPalindrome = str.toLowerCase() === reversedString ? true : false;
  return isPalindrome;
}

function reverseString(str) {
  return getEachCharacterInString(str);
}

// Get the number of characters in the string
function getStringLength(str) {
  let length = str.length;
  return length;
}

//Get the index of each character in the string and put it in concString
function getEachCharacterInString(str) {
  let concString = "";
  for (let i = getStringLength(str) - 1; i >= 0; i--) {
    concString = concString + str[i];
  }
  return concString;
}

console.log(isPalindrome("Madam"));

// ***************************** Task 1 Function 4 (FindLargest) ************************************//

function findLargest(arr) {
  // 1. Size of Array

  let sizeOfArr = arr.length; //convert the variable into an array
  let theMax = arr[0]; // declare a variable to hold the max number and set it to the first value of array
  for (let i = 1; i < sizeOfArr; i++) {
    //loop through the array comparing it with the next one. Change max every time
    theMax = findBigger(theMax, arr[i]);
  }
  return theMax;
}

// 2. Compare two vars
function findBigger(a, b) {
  let bigger = a > b ? a : b;
  return bigger;
}

// 3. Go thru each item in array comparing if bigger than next

console.log(findLargest([2, 5, 6, 9, 3, 1, 8]));

// ***************************** Task 1 Function 5 (Count Vowels) ************************************//
function countVowels(str) {
  let vowels = ["a", "e", "i", "o", "u"];

  // 1. Go thru the word provided
  let StringLen = String(str).length;
  let count = 0;

  for (let i = 0; i < StringLen; i++) {
    for (let x = 0; x < vowels.length; x++) {
      String(str).charAt(i) === vowels[x] ? count++ : count;
    }
  }
  return count;
}
console.log(countVowels("Jacarandamia"));
