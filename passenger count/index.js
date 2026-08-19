// let count = 0
// console.log (count)

// Exercise1
// let myAge = 70
// console.log (myAge)

// let counts = 5 + 7
// console.log(counts)

// let firstBatch = 5
// let secondBatch = 7

// let count = firstBatch + secondBatch
// console.log(count)

// let countEl = document.getElementById("count-el")

// let count = 0

// function increment () {
//     count = count + 1
//     console.log(count)

// }
// increment ()

// function save (){
//     console.log (count)
// }
// save()


// let message = "You have three new notifications"
// console.log(message)

// let username = "Per"
// console.log(message + ", " + username)

// let messageToUser = message + ", " + username + "!"

// console.log(messageToUser)

// Create two variables, name and greeting. The name variable should store your name,
// and the greeting should store e.g. "Hi, my name is "

// let name = "Uwizera Gaelle"
// console.log(name)
// let greeting = "Hello, my name is"
// console.log(greeting)

// Create a third variable, myGreeting, that contatenates the two strings
// Log myGreeting to the console

// let myGreeting = greeting + " "  +  name

// console.log(myGreeting)

// // let points = 4
// let bonusPoints = "10"

// let totalPoints = points + bonusPoints

// console.log(4 + 5) // 9
// console.log("2" + "4") // 24
// console.log("5" + 1) // 51
// console.log(100 + "100") // 100100




// Grab the welcome-el paragraph and store it in a variable called welcomeEl

// let welcomeEl = document.getElementById("welcome-el")

// // Create two variables (name & greeting) that contains your name
// // and the greeting we want to render on the page
// let names = "Bash "
// let greetings = "Hey, welcome to our page  "

// Render the welcome message using welcomeEl.innerText

// welcomeEl.innerText = greetings + names


// // Add an emoji to the end! 👋
// // WRITE YOUR CODE BELOW HERE
// // HINT: count = count + 1

// welcomeEl.innerText = welcomeEl.innerText + "👋"
// // shortcut for the above
// welcomeEl.innerText += "👋"


// let countEl = document.getElementById("count-el")
// let count = 0

// function increment() {
//     // Change this to use the plus equal technique you've learned
//     count +=  1
//     countEl.innerText = count
// }

// function save() {
//     console.log(count)
// // }

// // // Create the save feature---mine
// // // 1. Grab the save-el paragrah and store it in a variable called saveEl
// // let saveEl = document.getElementById("save-el")

// // let countEl = document.getElementById("count-el")
// // let count = 0
// // console.log(saveEl)
// // function increment() {
// //     count += 1
// //     countEl.innerText = count
// // }

// // function save() {
// //     // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
// //    let both = " - "
// //    let final = count + both
// //    console.log (final)
// //     // 3. Render the variable in the saveEl using innerText
// //     saveEl.innerText += final
// //     // NB: Make sure to not delete the existing content of the paragraph
// //     console.log(count)
// // }


// // Correct answer

// // 1. Grab the save-el paragrah and store it in a variable called saveEl
// let saveEl = document.getElementById("save-el")
// let countEl = document.getElementById("count-el")
// let count = 0

// console.log(saveEl)

// function increment() {
//     count += 1
//     countEl.innerText = count
// }

// function save() {
//     let countStr = count + " - "
//     // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
//     // 3. Render the variable in the saveEl using innerText
//     saveEl.innerText += countStr
//     // NB: Make sure to not delete the existing content of the paragraph
//     console.log(count)
// }


// setting count to zero
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}