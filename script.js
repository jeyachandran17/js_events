
function on_click() {
    let value = "You have clicked the button";
    document.getElementById("click").innerHTML = value; 
}

function on_mouseover() {
    let value = " Hyper Text Markup Language ";
    document.getElementById("hover").innerHTML = value; 
}

function on_mouseout() {
    let value = "viwe the answer hover the text";
    document.getElementById("hover").innerHTML = value; 
}

function on_change() {
    let value = document.getElementById("select").value;
    document.getElementById("change").innerHTML = value; 
}


function on_load() {
    alert("Page is loaded");
}
