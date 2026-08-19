const camera = document.querySelector(".camera-screen");
const flashButton = document.querySelector("#flashButton");
const canvas = document.querySelector("#photoCanvas");
const photoStrip = document.querySelector("#photoStrip");
const restartButton = document.querySelector("#restartButton");

let photos = [];


navigator.mediaDevices.getUserMedia({ video: true })
    .then(function(stream) {
        camera.srcObject = stream;
    })
    .catch(function(error) {
        console.log("Camera access denied:", error);
    });


flashButton.addEventListener("click", function() {

    if (photos.length === 3) {
        return;
    }
    
    canvas.width = camera.videoWidth;
    canvas.height = camera.videoHeight;
    
    const context = canvas.getContext("2d");
    
    context.drawImage(
        camera,
        0,
        0,
        canvas.width,
        canvas.height
    );
    
    const photo = canvas.toDataURL("image/png");
    photos.push(photo);
    console.log("Photos taken:", photos.length);
    
    if (photos.length === 3) {
        createPhotoStrip();
    }
    
});


function createPhotoStrip() {

    photoStrip.innerHTML = "";

    photos.forEach(function(photo) {
        const image = document.createElement("img");
        image.src = photo;
        photoStrip.appendChild(image);

    });

    flashButton.disabled = true;
    photoStrip.classList.add("show");
    restartButton.style.display = "block";

}

restartButton.addEventListener("click", function() {
    photos = [];
    photoStrip.innerHTML = "";
    photoStrip.classList.remove("show");
    flashButton.disabled = false;
    restartButton.style.display = "none";
});