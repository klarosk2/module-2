let array = [1, 2, 3, 4, "Otavio", "Seiji", "Rodrigues", "Mitsuoka"];
let counter = 0;
for (let x of array) {
  if(typeof x === 'number'){
    counter++
  }
};
console.log(counter);