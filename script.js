document.addEventListener("DOMContentLoaded", function () {
console.log("APNA App Loaded Successfully");

if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("./service-worker.js")
.then(function () {
console.log("APNA Service Worker Registered");
})
.catch(function (error) {
console.error("Service Worker Error:", error);
});
}
});
