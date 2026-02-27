let sceneNum = 1;
let images = ['images/forest1.jpg', 'images/forest2.jpg', 'images/forest3.jpg'];

document.getElementById("advance").onclick = advanceScene;

function advanceScene() {
    switch (sceneNum){
        case 0:
            document.getElementById("curImg").src = images[0];
            document.getElementById("caption").textContent = "You are on a forest road";
            sceneNum++;
            break;
        case 1:
            document.getElementById("curImg").src = images[1];
            document.getElementById("caption").textContent = "You are wandering through the forest";
            sceneNum++;
            break;
        case 2:
            document.getElementById("curImg").src = images[2];
            document.getElementById("caption").textContent = "You are lost in the forest";
            sceneNum++;
            document.getElementById("myDiv").classList.remove('hidden')
            break;
    }
}