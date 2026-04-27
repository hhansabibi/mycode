// function printcharacters(str){
//     for(let ch of str){
//         console.log(ch);
//     }
// }
// // takig input from user
// let userinput = prompt("enter your name");

// // calling function
// printcharacters(userinput);

// print vowels
function printvowels(string){
    let vowels="aeiouAEIOU";
    
    for (let ch of string){
        if (vowels.includes(ch)){
            console.log(ch);
        
        
        }
    }
}
// takig input from user
let userinput = prompt("enter your name");
// calling function
printvowels(userinput);
