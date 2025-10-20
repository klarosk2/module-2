const nomes = {
    namest: "Otavio", namend: "Seiji", namerd: "Rodrigues", nameth: "Mitsuoka"};

let text = "";
for (let x in nomes) {
  text += " "+x;
};
console.log(text);