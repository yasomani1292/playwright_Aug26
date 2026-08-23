function anagram()
{
  let string1 = "Silent"
  let string2 ="Listn"
string1 = string1.toLowerCase();
string2 = string2.toLowerCase();

string1 = string1.split("").sort().join("")
string2 = string2.split("").sort().join("")
if(string1 === string2)
    return "Anagrams"
else
    return "Not a Anagram"
}
console.log(anagram());

function ChangeCase(str)
{
    let final = "";
    for(let char of str)
    {
        if(char>='A' && char<='Z')
        {
            final += char.toLowerCase();
        }
        else if(char>='a' && char<='z')
        {
            final += char.toUpperCase();
        }
        else{
            final += char
        }
    }
    return final;
}
console.log(ChangeCase("yASO"));

let str = "MADAO"
console.log(str === str.split("").reverse().join("") ? "Palindrome" : "Not a palindrome")

function sortArray(Array)
{
    return Array.sort().join();
}
console.log(sortArray(["mango", "apple", "banana"]))

function secondLargest(arr)
{
    arr.sort((a,b)=>a-b);
    return arr[arr.length-2];
}
console.log(secondLargest([30,10,20]));