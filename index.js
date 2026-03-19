const cowsay = require("cowsay");

console.log(cowsay.say({
    text : "My name is " + process.env.MY_NAME + " and my campus is " + process.env.CAMPUS,
    e : "oO",
    T : "U "
}));