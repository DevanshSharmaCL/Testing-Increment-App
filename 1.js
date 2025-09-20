let saveEl = document.getElementById("Save")
let countEl = document.getElementById("Count")
let count = 0 ;

// fucntion for increment 
function increment(){
    count += 1
    // now we connect
    countEl.textContent = count
}

// function for save
function save(){
    let countStr = " " + count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}   

