let count = 0;
let interval;
let isPaused = true;
loading = document.querySelector(".fill");
percent = document.querySelector(".percent");
downloaded = document.querySelector(".done");
state = document.querySelector(".status");
start = document.querySelector("#startBtn");
start = document.querySelector("#startBtn");
reset = document.querySelector("#resetBtn");

reset.style.display = "none";
start.addEventListener("click", function(){
    if(isPaused){
        isPaused = false;
        start.innerText = "Pause"
        reset.style.display = "initial";
        state.style.display = "block";
        downloaded.style.display = "none";
    
     interval = setInterval(function(){
        if(count<=99)
        {
            count++;
            loading.style.width = `${count}%`;
            percent.innerText = `${count}%`;
            if(percent.innerText == `${100}%`)
            {
                clearInterval(interval);
                downloaded.style.display = "initial";
                state.style.display = "none";
                isPaused = true;
            }
            else
                {
                    state.textContent = "Downloading..."
                }
            }
        }, 1000);
    }
    else
    {
        clearInterval(interval);
        isPaused = true;
        start.textContent = "Resume";
        state.textContent = "Downloading Paused";
    }
});

reset.addEventListener("click", function(){
    clearInterval(interval);
    count = 0;
    isPaused = true;

    // Reset visuals
    loading.style.width = "0%";
    percent.innerText = "0%";
    percent.style.display = "block";
    state.textContent = "Download";
    state.style.display = "block";
    downloaded.style.display = "none";

    // Reset button states
    start.innerText = "Start Downloading";
    reset.style.display = "none";
});
