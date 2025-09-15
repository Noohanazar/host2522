let directory = document.getElementById("directory");
const txtSelected = document.getElementById("selected");
const btnAddToSpeedDiall = document.getElementById("addToSpeedDial");
const btnCallSpeedDiall = document.getElementById("callSpeedDial");

let txtParas;
let selected;

btnAddToSpeedDiall.addEventListener("click", addToSpeedDial);
btnCallSpeedDiall.addEventListener("click", callSpeedDial);

getData();

function getData() {
  fetch("directory.json")
    .then((res) => res.json())
    .then((data) => processData(data))
    .catch((error) => console.log(`Error - ${error}`));
}

function processData(data) {
  localStorage.clear();

  let dirList = "";
  for (let i = 0; i < data.length; i++) {
    dirList += `<p class='entry'>${data[i]["name"]} (  
        ${data[i]["type"]} ) : ${data[i]["number"]}</p>`;
  }
  //grabs collection (array) of all p tags
   directory.innerHTML = dirList;
  txtParas = Array.from(document.getElementsByClassName("entry"));
  console.log(txtParas);
  txtParas.forEach(item => item.addEventListener("click", displaySelected));

}

function displaySelected() {
  console.log("add event listener");
}
