const accountId = 144553
let accountEmail = "shakti@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 not allowed

accountEmail = "heehe@gmail.com"
accountPassword = "21313113"
accountCity = "Bengaluru"

/*
.
prefer not to use var
because of issue in block scope and functional scope 
*/

console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);
