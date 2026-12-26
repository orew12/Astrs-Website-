const panels = document.querySelectorAll(".tab-panel");
const buttons = document.querySelectorAll(".nav-btn[data-tab]");

buttons.forEach((button) => {
     button.addEventListener("click", () => {
          const chosenTab = button.dataset.tab;
          buttons.forEach((btn) => {
               btn.classList.remove("active");
          });
          panels.forEach((panel) => {
               panel.classList.remove("active");
          });
          button.classList.add("active");
          const targetPanel = document.querySelector(`.tab-panel[data-panel="${chosenTab}"]`);
          if (targetPanel) targetPanel.classList.add("active");

     });
});

const monthYearLabel = document.getElementById("cal-month-year");
const calDays = document.getElementById("cal-days");
const prevBtn = document.getElementById("cal-prev");
const nextBtn = document.getElementById("cal-next");
const currentDateText = document.getElementById("current-date");
if(monthYearLabel && calDays && prevBtn && nextBtn) {
     const today = new Date();
     let viewYear = today.getFullYear();
     let viewMonth = today.getMonth();
     let selectedKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
     const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
     
     function renderCalendar() {
          monthYearLabel.textContent = `${monthNames[viewMonth]} ${viewYear} ♡`;
          calDays.innerHTML = "";
          const firstDay = new Date(viewYear, viewMonth, 1).getDay();
          const daysInMonth = new Date(viewYear, viewMonth + 1,0).getDate();

          for (let i= 0;
               i < firstDay;
               i++
          ) {
               calDays.appendChild(document.createElement("span"));
          }
          for (let day = 1;
               day <= daysInMonth; 
               day++

          ) {
               const cell = document.createElement("span");
               cell.className = "cal-day";
               cell.textContent = day;
               const key = `${viewYear}-${viewMonth}-${day}`;
               if ( 
                    day === today.getDate() &&
                    viewMonth === today.getMonth() &&
                    viewYear === today.getFullYear()
               ) {
                    cell.classList.add("today");
               }
               if (key === selectedKey) {
                    cell.classList.add("selected");
               }
               cell.addEventListener("click", () => {
                    selectedKey = key;
                    if (currentDateText) {
                         currentDateText.textContent = `${monthNames[viewMonth]} ${day}`;
                    } renderCalendar();
               });
               calDays.appendChild(cell);
          }
     }
     prevBtn.addEventListener("click", () => {
          viewMonth--;
          if (viewMonth < 0) {
               viewMonth = 11;
               viewYear--;
          }
          renderCalendar();
     });
     nextBtn.addEventListener("click", () => {
          viewMonth++;
          if(viewMonth >11 ) {
          viewMonth = 0;
          viewYear++;
          }
          renderCalendar();
     });
     renderCalendar();
}
const MIRACULOUS_TRACKS = [
     { 
          title: "Miraculous Ladybug Theme Song",
          label: "Theme ♪",
          videoId: "YOUR_REAL_11_CHAR_ID"
     }
];
let ytMusicPlayer = null;
let musicIndex = 0;
let musicTimer = null;
(function loadYouTubeMusicAPI() {
     if (window.YT && window.YT.Player) {
          initYouTubeMusicPlayer();
          return;
     }
     const prevReady = window.onYouTubeIframeAPIReady;
     window.onYouTubeIframeAPIReady = function () {
          if (typeof prevReady === "function") prevReady();
          initYouTubeMusicPlayer();
     };
     if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
          const tag = document.createElement("script");
          tag.src = "https://www.youtube.com/iframe_api";
          document.head.appendChild(tag);
     }
})();
function initYouTubeMusicPlayer() {
     if (!document.getElementById("yt-music-player")) return;
     ytMusicPlayer = new YT.Player("yt-music-player", {
          height: "1", width: "1", videoId: MIRACULOUS_TRACKS[musicIndex].videoId, 
          playerVars: {
               playsinline: 1,
               origin: window.location.origin
          },
          events: {
               onReady: (e) => {
                    e.target.setVolume(100);
                    syncMusicLabels();
               },
               onStageChange: onMusicStateChange,
               onError: (e) => console.error("YT music Error", e.data)
          }
     });
}
function formatMusicTime(seconds) {
     const safe = Math.max(0, Math.floor(seconds || 0));
     const mins = String(Math.floor(safe / 60)).padStart(2, "0");
     const secs = String(safe % 60).padStart(2,"0"
     );
     return `${mins}:${secs}`;
}
function syncMusicLabels() {
     const track = MIRACULOUS_TRACKS[musicIndex];
     const trackEl = document.getElementById("music-track");
     const titleEl = document.getElementById("music-title");
     if (trackEl) trackEl.textContent = ` ${track.label} `;
     if (titleEl) titleEl.textContent = ` ${track.title}`;
}
function stopMusicTimer() {
     if (musicTimer !== null) {
          clearInterval(musicTimer);
          musicTimer = null;
     }
}
function onMusicStateChange(event) {
     const pauseBtn = document.getElementById("music-pause");
     const timeEl = document.getElementById("music-time");
     stopMusicTimer();
     if (event.data === YT.PlayerState.PLAYING) {
          if (pauseBtn) pauseBtn.textContent = "⏸";
          musicTimer = setInterval(() => {
               if (ytMusicPlayer && timeEl && typeof ytMusicPlayer.getCurrentTime === "function") {
                    timeEl.textContent = ` ${formatMusicTime(ytMusicPlayer.getCurrentTime())} `;
               }
          }, 500);
     } else if (pauseBtn) {
          pauseBtn.textContent = "▶";
     }
}
function switchMusicTrack(step) {
     musicIndex = (musicIndex + step + MIRACULOUS_TRACKS.length) % MIRACULOUS_TRACKS.length;
     syncMusicLabels();
     const timeEl = document.getElementById("music-time");
     if (timeEl) timeEl.textContent = "00:00";
     if (ytMusicPlayer && typeof ytMusicPlayer.loadVideoById === "function"
     ) {
          ytMusicPlayer.loadVideoById(MIRACULOUS_TRACKS[musicIndex].videoId);
     }
}
document.getElementById("music-pause")?.addEventListener("click", () => 
{
     if (!ytMusicPlayer || typeof ytMusicPlayer.getPlayerState !== "function") return;
     ytMusicPlayer.unMute();
     ytMusicPlayer.setVolume(100);
  if (ytMusicPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
    ytMusicPlayer.pauseVideo();
  } else {
    ytMusicPlayer.playVideo();
  }
});

document.getElementById("music-prev")?.addEventListener("click", () => switchMusicTrack(-1));
document.getElementById("music-next")?.addEventListener("click", () => switchMusicTrack(1));