/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/
// 
// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (petBreed, petName) => {
  if (!petBreed || !petName) {
    console.log("Missing information. Please provide a valid pet.");
    return;
  }

  if (petBreed === 'dog') {
    console.log(`I love dogs! ${petName} is so cute!`);
  } else if (petBreed === 'cat') {
    console.log(`I love cats! ${petName} is so cute!`);
  } else if (petBreed === 'turtle') {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`);
  } else if (petBreed === 'snake') {
    console.log(`Not a fan, please take ${petName} and leave.`);
  } else {
    console.log("What an...interesting pet.");
  }

};



// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

  const loopFromOneUpToAnother = (firstNum, secondNum) {
  // If numbers are equal or the second is smaller, do nothing
  if (firstNum >= secondNum) 
    return;
  }

  // Otherwise, print from firstNum up to (but not including) secondNum
  for (let i = firstNum; i < secondNum; i++) {
    console.log(i);
  }



// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
// If the string is empty, do nothing
  if (str.length === 0) {
    return;
  }

  for (let i = 0; i < str.length; i++) {
   console.log(str[i].toUpperCase());
  }
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  let upperCaseCount = 0;
  let lowerCaseCount = 0;
  let neitherCount = 0;

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char >= 'A' && char <= 'Z') {
      upperCaseCount++;
    } else if (char >= 'a' && char <= 'z') {
      lowerCaseCount++;
    } else {
      neitherCount++;
    }
  }

  return {
    upperCase: upperCaseCount,
    lowerCase: lowerCaseCount,
    neither: neitherCount,
  };  
};

// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  // If the array is empty, return an empty array
  if (gnomes.length === 0) {
    return [];
  }

  // Filter to only include gnomes with more than one stolen decoration
  // Then map to get just their names
  const greedyGnomes = gnomes
    .filter(gnome => gnome.stolenDecorations.length > 1)
    .map(gnome => gnome.name);

  return greedyGnomes;
};



// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,

  }

