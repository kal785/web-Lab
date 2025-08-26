//question 1
function evenOrOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}
console.log(evenOrOdd(4)); 
console.log(evenOrOdd(7)); 

//question 2
function reverseWord(word) {
    return word.split('').reverse().join('');
}
console.log(reverseWord("hello")); 
console.log(reverseWord("JavaScript"));

//question 3
function findLargestNumber(numbers) {
    return Math.max(...numbers);
}
console.log(findLargestNumber([3, 1, 4, 1, 5, 9, 2])); 
console.log(findLargestNumber([-1, -5, -2, -8]));
console.log(findLargestNumber([10])); 

//question 4
function countVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    return str.toLowerCase().split('').filter(char => vowels.includes(char)).length;
}
console.log(countVowels("hello"));
console.log(countVowels("JavaScript")); 
console.log(countVowels("rhythm")); 

//question 5
function multiplicationTable(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} * ${i} = ${n * i}`);
  }
}
multiplicationTable(10)

//question 6
function noduplicate(arr) {
  const uniqueArray = [];   
  for (let i = 0; i < arr.length; i++) {
    if (!uniqueArray.includes(arr[i])) {
      uniqueArray.push(arr[i]);
    } 
  }
  return uniqueArray;
} 
console.log(noduplicate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3]));

//question 7
function sumofdigits(num){
  let sum = 0;
  while (num > 0) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }
  return sum;
}
console.log(sumofdigits(12345));

//question 8
function palindrome(str) {
  const reversedStr = str.split('').reverse().join('');
  return str === reversedStr;
}
console.log(palindrome('anna')); 

//question 9
function longestWord(sentence) {
  const words = sentence.split(' ');
  let longest = words[0];   
  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    } 
  }
  return longest;
}
console.log(longestWord('this is a random sentence'));

//question 10
function frequencecounter(str){
  const frequency = {};
  for (var char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }
  return frequency;
}
console.log(frequencecounter('she is just a girl'));