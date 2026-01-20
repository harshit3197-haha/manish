let current = 1;
const total = 8;

const videos = document.querySelectorAll("video");

function stopAllVideos(){
  videos.forEach(v => {
    v.pause();
    v.currentTime = 0;
  });
}

function playCurrentVideo(){
  let vid = document.querySelector("#p"+current+" video");
  if(vid){
    vid.play().catch(()=>{});
  }
}

// INITIAL STATE
stopAllVideos();

document.getElementById("next").addEventListener("click", ()=>{
  if(current < total){
    stopAllVideos();
    document.getElementById("p"+current).style.transform = "rotateY(-180deg)";
    current++;
    playCurrentVideo();
  }
});

document.getElementById("prev").addEventListener("click", ()=>{
  if(current > 1){
    stopAllVideos();
    current--;
    document.getElementById("p"+current).style.transform = "rotateY(0deg)";
    playCurrentVideo();
  }
});

