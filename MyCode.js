//alert("HEY JOHN");

/*
// VANILLA JS version
function changeH1() {
    document.getElementById("myMessage").innerHTML = "Hello World from Javascript";
}

addEventListener("load", changeH1);
*/

// JQuery version:

$(start);

function start() {
    /*$("h2 + button").on("click", increase);
    $("h2 + button + button").on("click", decrease);*/
    // solution needed with n'th child

    $("button:nth-of-type(1)").on("click", increase);
    $("button:nth-of-type(2)").on("click", decrease);
}

function increase() {
    num = Number($(".counter").html());
    num++;
    $(".counter").html(num);
}

function decrease() {
    num = Number($(".counter").html());
    num--;
    $(".counter").html(num);
}
