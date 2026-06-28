const { createInterface } = require('node:readline');

const ask = (query) => {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(query, (ans) => { rl.close(); resolve(ans); }));
}; 




const items = ['rock','paper','scissors']

const evaluate = (random, player) => {
 if (random === player ) return 'Tie'
 return ((items.indexOf(random) - items.indexOf(player) + 3 ) % 3) === 1 ? 'YOU LOSE' : "YOU WIN"
}
const main = async () => {
let selected = null
let valid = true

while (valid) {
const slected = await ask(`Choose from this list (${items.join(',')})`)
if (items.includes(slected.toLowerCase())){
    selected = slected.toLowerCase()
    valid = false
}
}

const rnd = items[Math.floor(Math.random() * items.length)]
console.log(`You choosed: ${selected}`)
console.log(`PC choosed: ${rnd}`)
const result = evaluate(rnd,selected)
console.log(result)

}

main()