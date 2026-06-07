// 1. MULTILINE STRING USING TEMPLATE LITERALS
let message = `This is line 1
This is line 2  
This is line 3`;
console.log(message);

// 2. FUNCTION THAT USES TEMPLATE LITERALS FOR HTML GENERATION
let makeHeading = title => `<h1>${title}</h1>`;
console.log(makeHeading("My Page"));

// 3. CONVERT REGULAR FUNCTIONS TO ARROW FUNCTIONS
let multiply = (a, b) => a * b;
console.log(multiply(4, 5));

// 4. USE ARROW FUNCTIONS WITH ARRAY METHODS
let nums = [1, 2, 3, 4];
let doubled = nums.map(n => n * 2);
console.log(doubled);