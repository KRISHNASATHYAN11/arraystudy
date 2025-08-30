// [ no,district,+ve cases, death rate, curred rate ,1st dose vaccine , 2nd dose vaccine ]

covid_data = [
  [1, "Ernakulam", 34000, 2000, 23000, 20000, 2000],
  [2, "Thiruvananthapuram", 25000, 1500, 18000, 15000, 1800],
  [3, "Kozhikode", 27000, 1800, 20000, 19000, 1700],
  [4, "Thrissur", 30000, 1900, 22000, 21000, 2000],
  [5, "Kottayam", 20000, 1200, 15000, 14000, 1200],
  [6, "Kannur", 22000, 1300, 17000, 16000, 1300],
  [7, "Alappuzha", 24000, 1400, 19000, 18000, 1500],
  [8, "Pathanamthitta", 18000, 1000, 14000, 13000, 1100],
];

// Is there any district with +ve cases > 25000 //

let positiveCase = covid_data.some((eachElement) => eachElement[2]);
console.log(positiveCase);

// Check every district with +ve cases > 25000 or not //

let everyDistrict = covid_data.every((eachElement) => eachElement[2] > 25000);
console.log(everyDistrict);

// // Print total number of positive cases

let positiveArray = covid_data.map((eachData) => eachData[2]);
let totalCase = positiveArray.reduce((acc, curr) => acc + curr);
console.log(totalCase);

// District having Highest +ve case :
let highestCase = positiveArray.reduce((acc, curr) =>
  acc > curr ? acc : curr
);
console.log(highestCase);
// District having Highest 1st dose vaccine  :

let district = covid_data.reduce((acc, curr) =>
  acc[5] > curr[5] ? acc : curr
);
console.log(district);

// District having lowest death :

let lowestDeath = covid_data.reduce((acc, curr) =>
  acc[3] < curr[3] ? acc : curr
);
console.log(lowestDeath);

// Sort data with +ve case in descending order :
let positiveCases = covid_data.sort((a, b) => b[2] - a[2]);
console.log(positiveCases);

// -----------------------------------------------

// Sort data with 1st dose vaccine

let firstDose = covid_data.sort((a, b) => a[5] - b[5]);
console.log(firstDose);

// Print thrissur details
let details = covid_data.find((eachData) => eachData[1] == "Thrissur");
console.log(details);

// Print total number of positive cases

let positiveArrays = covid_data.map((eachData) => eachData[2]);
let totalCases = positiveArray.reduce((acc, curr) => acc + curr);
console.log(totalCases);

// Print total number of curred cases

let curredCase = covid_data.map((eachData) => eachData[4]);
let totalcurred = curredCase.reduce((acc, curr) => acc + curr);
console.log(totalcurred);
