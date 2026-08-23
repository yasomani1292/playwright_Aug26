

function fizzname(num, name){
if(num % 3 == 0 && num % 5 == 0)
{
    return "FizzBuzz";
}
else if (num % 5 == 0)
{
    return "Buzz";
}
else if (num % 3 == 0)
{
    return "Fizz";
}
    else
    {
        return name;
    }
}

// console.log(fizzname(10 , "yaso"));
// console.log(fizzname(12 , "yaso"));
console.log(fizzname(30 , "yaso"));
// console.log(fizzname(28 , "yaso"));

function TicketPrice(age, isStudent)
{
    if(typeof age !== "number" && typeof isStudent !== "boolean")
    {
        return "invalid input"
    }
    const basePrice = 200;
    let finalprice = basePrice;
    if(age<12)
    {
        finalprice = finalprice * 0.50
    }
    else if(age <=60)
    {
        finalPrice = finalprice * 0.75
    }
    
    if(isStudent === true)
    {
        finalprice = finalprice * 0.9
    }
    return finalprice;
}
console.log(TicketPrice(11,true));
console.log(TicketPrice(45, true));

function SumOfDigits(n)
{
    let sum =0;
    while(n>0)
    {
        sum = sum+ n%10;
        n = Math.floor(n/10);
    }
    return sum;
}

console.log(SumOfDigits(1239))


function Logistics(weight, zone)
{
    let fee
    if(zone === "local")
    {
        fee = 50;
    }

else if(zone === "national")
    {
        fee = 100;
    }
   else  if(zone === "International")
    {
        fee = 100;
    }
    else{
        return "Invalid Zone"
    }

    if(weight>2)
    {
        fee = fee + (weight-2) * 20;
    }

    return fee
}

console.log(Logistics(20 , "local"))
console.log(Logistics(20 , "national"))
console.log(Logistics(20 , "International"))
console.log(Logistics(20 , "nope"))