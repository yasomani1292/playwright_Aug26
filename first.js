    let num= 67758;
 
if(num%3==0)
    console.log("Number is divisible by 3");
else
    console.log("Number is not divisible by 3");
 
 
 
// ==, ===
 
let a=10;
let b="10";
 
console.log(a==b);  //true  will consider only value and not the type of variables
console.log(a===b);  //false  will consider both value and type of variables
 
 
//vowels
 
let ch='u'
 
if(ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u')
    console.log("Character is a vowel");
else
    console.log("Character is not a vowel");
 
let num1=34, num2=45, num3=12;
if(num1>num2 && num1>num3)
    console.log("num1 is the largest");
else if(num2>num1 && num2>num3)
    console.log("num2 is the largest");
else
    console.log("num3 is the largest");
 
 
//switch case --> can be used only if you are checking for equality of a variable with some values
 
ch='A'
switch(ch) {   //whole number, String,character , equality check
    case 'a','A':
    case 'e','E':
    case 'i','I':
    case 'o','O':
    case 'u','U': console.log("Character is a vowel")
                  break
    default: console.log("Character is not a vowel")
              break
}
 
console.log(35569/7)
    