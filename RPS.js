const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});



const Iteam = ['ROCK','Paper','Scissors']



function computer() {
    const randomItem = Iteam[Math.floor(Math.random() * Iteam.length)]
    return randomItem;
}
function human(){
    rl.question('choose from the list (ROCK,Paper,Scissors)')
    if (Iteam.includes(rl)){
        return rl ;
    }
    else {
        console.log("your choice dosn't exist")
    }

}
console.log(computer())
console.log(human())
if (computer()=='ROCK' && human()=='Paper'){
    console.log('Human win')
}
else if (computer()=='ROCK' && human()=='Scissors'){
    console.log('Computer win')
}
else if (computer()=='ROCK' && human()=='ROCK'){
    console.log('Tie')
}
else if (computer()=='Paper' && human()=='Scissors'){
    console.log('human win')
}
else if (computer()=='Paper' && human()=='ROCK'){
    console.log('Computer win')
}
else if (computer()=='Paper' && human()=='Paper'){
    console.log('Tie')
}
else if (computer()=='Scissors' && human()=='ROCK'){
    console.log('human win')
}
else if (computer()=='Scissors' && human()=='Paper'){
    console.log('Computer win')
}
else if (computer()=='Scissors' && human()=='Scissors'){
    console.log('Tie')
}
