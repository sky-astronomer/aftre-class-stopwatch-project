var seconds = 0;
var timer = null;
function starter() {
    if (timer !== null) {
        return;

    }
    timer = setInterval(function () {
        seconds++;
        var sc = seconds % 60;
        document.getElementById("A").innerHTML =  String(sc).padStart(2, "0");

    }, 1000);

}
function stwatch() {
    clearInterval(timer);
    timer = null;
}
function rstimer() {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    document.getElementById("A").innerHTML = "00";
}