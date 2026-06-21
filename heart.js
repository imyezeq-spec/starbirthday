const video = document.getElementById("video");
const heart = document.getElementById("heart");
const message = document.getElementById("message");

if(video && heart){

navigator.mediaDevices.getUserMedia({
    video:true
}).then(stream=>{
    video.srcObject = stream;
});

const hands = new Hands({
    locateFile:file=>
    `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands:1,
    modelComplexity:1,
    minDetectionConfidence:0.5,
    minTrackingConfidence:0.5
});

hands.onResults(results=>{

    if(!results.multiHandLandmarks.length)
        return;

    const hand = results.multiHandLandmarks[0];

    const thumb = hand[4];
    const index = hand[8];

    const dx = thumb.x - index.x;
    const dy = thumb.y - index.y;

    const distance =
        Math.sqrt(dx*dx + dy*dy);

    const scale =
        Math.max(1, distance * 25);

    heart.style.transform =
        `scale(${scale})`;

    if(scale > 6 && message){
        message.classList.add("show");
    }

});

const camera = new Camera(video,{
    onFrame: async()=>{
        await hands.send({
            image:video
        });
    },
    width:640,
    height:480
});

camera.start();

}