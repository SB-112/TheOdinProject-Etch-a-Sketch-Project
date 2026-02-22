const divContainer = document.getElementById('div-container');
const colorPicker = document.getElementById('colorPicker');
let color = colorPicker.value;

colorPicker.addEventListener('input', (e) => {
    color = e.target.value;
});

let gridSize = 16;
function changeGridSize(){
    gridSize = prompt('Type Grid Size | Max: 100');
    if(gridSize == null) gridSize = 16;
    else if(isNaN(gridSize)){
        alert("Invalid Input!");
    }else if(Number(gridSize) > 100){
        gridSize = 100;
        alert("Grid Size should not exceed 100");
    }else if(Number(gridSize) < 1){
        gridSize = 100;
        alert("Grid Size should not be less than 1");
    }
    buildGrid();
}

function buildGrid(){
    divContainer.innerText = "";
    for(let i = 0; i < gridSize; i++){
    const row = document.createElement('div');
    row.classList.add('row');

    for(let j = 0; j < gridSize; j++){
        const square = document.createElement('div');
        square.classList.add('square');
        row.appendChild(square);

        square.addEventListener('mouseenter', () =>{
            square.style.backgroundColor = color;     
        });
    }
    divContainer.appendChild(row);  
}
}
function clearGrid(){
    divContainer.innerHTML = "";
    buildGrid();
}

buildGrid();



