// WAP to validate the username and password. Store a password in a variable. If the entered password matches, print "Login successful", otherwise print "Wrong password".

let password = "Yasothai"
let username = "Mani"

if (username === "Mani" && password === "Yasothai") {
    console.log("login successful")
}
else {
    console.log("Wrong password")
}


// WAP to display the temperature of the room: 
// Given temperature:
// Above 40 → "Very Hot"
// 30–40 → "Hot"
// 20–29 → "Normal"
// Below 20 → "Cold"
// let weather = 0;

if (weather > 40) {
    console.log("Very Hot");
}
else if (weather >= 30 && weather <= 40) {
    console.log("Hot")
}
else if (weather >= 20 && weather <= 29) {
    console.log("Normal")
}
else {
    console.log("Cold")
}


// WAP to display the grade of student when the marks are given

let marks = 100;

if (marks > 80) {
    console.log("Grade A");
}
else if (marks >= 60) {
    console.log("Grade B")
}
else if (marks >= 35) {
    console.log("Grade C")
}
else {
    console.log("Grade D")
}


