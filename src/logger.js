const fs = require('fs');

async function logUserVisit(ip) {

    const log = ip+"\n";

    fs.appendFile("./visitors.txt", log, (err) => {
        if (err) {
            console.log("Error writting to file: "+err)
        }
    })
}

function sayHello() {

}

module.exports = {logUserVisit, sayHello};