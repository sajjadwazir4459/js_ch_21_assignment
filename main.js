let username = prompt("Enter your name");
let putname = ["sajjad", "noorullah", "afnan", "luqman", "rashid"];
let name = username.toUpperCase();
let name1 = username.toLowerCase();
for (let i = 0; i < putname.length; i++) {
    if (username === putname[i]) {
        console.log("Name Found" + " uppercase: " + username.toUpperCase())
        console.log("Name Found" + " Lowercase: " + username.toLowerCase())
    }

}


