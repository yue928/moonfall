/* ==========================================================================
   Shared music player — builds its own markup and mounts it on every page
   that includes this script + player.css. Opened by clicking "YUE" in the
   topbar (id="yueToggle"); no navigation, no new page.

   Cross-page continuity: this is a plain multi-page site, so a real <audio>
   element can't literally survive a browser navigation — there is no way to
   do that without turning the site into a single-page app. What this does
   instead: it continuously saves {track, time, playing} to localStorage
   while playing, and every page reads that back on load and resumes from
   there — same track, same position, still playing. The only gap is the
   unavoidable moment of the page swap itself, and browsers sometimes require
   one tap to let audio resume after a fresh page load (autoplay-with-sound
   policy) — if that happens the track is still loaded at the exact right
   spot, just paused, so a single tap on the pin picks it back up.

   To add your own tracks: edit TRACKS below. Drop the audio files in the
   /music folder (sibling to /html) and point src at them.
   ========================================================================== */
(function(){
  "use strict";

  var TRACKS = [
    { title:"Add your track 1", artist:"Artist name", src:"../music/track-1.mp3" },
    { title:"Add your track 2", artist:"Artist name", src:"../music/track-2.mp3" },
    { title:"Add your track 3", artist:"Artist name", src:"../music/track-3.mp3" },
    { title:"Add your track 4", artist:"Artist name", src:"../music/track-4.mp3" },
    { title:"Add your track 5", artist:"Artist name", src:"../music/track-5.mp3" }
  ];

  var STORAGE_KEY = "yuePlayer:v1";
  var REST_ANGLE  = 2;   // arm resting near the record's outer edge (track start)
  var END_ANGLE   = 46;  // arm swept toward the label (track end)

  var yueBtn = document.getElementById("yueToggle");
  if (!yueBtn) return;

  /* ---------- build markup ---------- */
  var overlay = document.createElement("div");
  overlay.className = "player-overlay";
  overlay.id = "playerOverlay";
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="player-backdrop" id="playerBackdrop"></div>' +
    '<div class="player-panel" role="dialog" aria-modal="true" aria-label="Music player">' +
      '<button class="player-close" id="playerClose" aria-label="Close player">&times;</button>' +
      '<div class="player-deck">' +
        '<div class="vinyl" id="vinyl">' +
          '<div class="vinyl-label">' +
            '<svg viewBox="500 500 200 200" aria-hidden="true">' +
              '<defs>' +
                '<mask id="playerMoonMask" maskUnits="userSpaceOnUse" x="56" y="56" width="707" height="1089">' +
                  '<rect x="56" y="56" width="707" height="1089" fill="#000"/>' +
                  '<circle cx="600" cy="600" r="50" fill="#fff"/>' +
                  '<circle cx="585" cy="580" r="45" fill="#000"/>' +
                '</mask>' +
              '</defs>' +
              '<rect class="moon" x="56" y="56" width="707" height="1089" mask="url(#playerMoonMask)"/>' +
            '</svg>' +
          '</div>' +
          '<div class="vinyl-spindle"></div>' +
        '</div>' +
        '<div class="tonearm-pivot" id="tonearmPivot"></div>' +
        '<div class="tonearm" id="tonearm">' +
          '<div class="tonearm-counterweight"></div>' +
          '<div class="tonearm-body"></div>' +
          '<div class="tonearm-pin" id="tonearmPin" role="slider" tabindex="0" ' +
               'aria-label="Playback position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>' +
        '</div>' +
      '</div>' +
      '<div class="player-info">' +
        '<div class="player-title" id="playerTitle">—</div>' +
        '<div class="player-artist" id="playerArtist">—</div>' +
        '<div class="player-progress" id="playerProgress">' +
          '<div class="player-progress-fill" id="playerProgressFill"></div>' +
        '</div>' +
        '<div class="player-time">' +
          '<span id="playerTimeCur">0:00</span>' +
          '<span id="playerTimeDur">0:00</span>' +
        '</div>' +
      '</div>' +
      '<ul class="player-list" id="playerList" aria-label="Playlist"></ul>' +
    '</div>' +
    '<audio id="playerAudio" preload="metadata"></audio>';
  document.body.appendChild(overlay);

  var backdrop      = document.getElementById("playerBackdrop");
  var closeBtn      = document.getElementById("playerClose");
  var audio         = document.getElementById("playerAudio");
  var titleEl       = document.getElementById("playerTitle");
  var artistEl      = document.getElementById("playerArtist");
  var progressBar   = document.getElementById("playerProgress");
  var progressFill  = document.getElementById("playerProgressFill");
  var timeCur       = document.getElementById("playerTimeCur");
  var timeDur       = document.getElementById("playerTimeDur");
  var listEl        = document.getElementById("playerList");
  var tonearm       = document.getElementById("tonearm");
  var pin           = document.getElementById("tonearmPin");
  var pivotEl       = document.getElementById("tonearmPivot");

  var current  = 0;
  var dragging = false;
  var started  = false;

  function fmtTime(s){
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return m + ":" + (sec < 10 ? "0" : "") + sec;
  }

  function renderList(){
    listEl.innerHTML = "";
    TRACKS.forEach(function(t, i){
      var li  = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "player-track" + (i === current ? " active" : "");
      btn.innerHTML =
        '<span class="player-track-num">' + (i + 1) + '</span>' +
        '<span class="player-track-title">' + t.title + '</span>' +
        '<span class="player-track-artist">' + t.artist + '</span>';
      btn.addEventListener("click", function(){ loadTrack(i, true); });
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  function setArmAngle(deg){
    deg = Math.max(REST_ANGLE, Math.min(END_ANGLE, deg));
    tonearm.style.transform = "rotate(" + deg + "deg)";
    pin.setAttribute("aria-valuenow", Math.round((deg - REST_ANGLE) / (END_ANGLE - REST_ANGLE) * 100));
    return (deg - REST_ANGLE) / (END_ANGLE - REST_ANGLE);
  }

  function angleFromPointer(clientX, clientY){
    var r = pivotEl.getBoundingClientRect();
    var dx = clientX - r.left, dy = clientY - r.top;
    return Math.atan2(dy, dx) * 180 / Math.PI - 90;
  }

  function saveState(){
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        track: current,
        time: audio.currentTime || 0,
        playing: !audio.paused && !audio.ended,
        savedAt: Date.now()
      }));
    } catch(e){ /* localStorage unavailable (private mode etc.) — state just won't persist */ }
  }

  function loadTrack(i, autoplay){
    current = (i + TRACKS.length) % TRACKS.length;
    var t = TRACKS[current];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    Array.prototype.forEach.call(listEl.querySelectorAll(".player-track"), function(btn, idx){
      btn.classList.toggle("active", idx === current);
    });
    setArmAngle(REST_ANGLE);
    progressFill.style.width = "0%";
    timeCur.textContent = "0:00";
    timeDur.textContent = "0:00";
    started = true;
    if (autoplay) audio.play().catch(function(){ /* no audio file at that path yet */ });
    saveState();
  }

  audio.addEventListener("play",  function(){
    overlay.classList.add("playing");
    yueBtn.classList.add("player-active");
    saveState();
  });
  audio.addEventListener("pause", function(){
    overlay.classList.remove("playing");
    yueBtn.classList.remove("player-active");
    saveState();
  });
  audio.addEventListener("ended", function(){ loadTrack(current + 1, true); });
  audio.addEventListener("loadedmetadata", function(){ timeDur.textContent = fmtTime(audio.duration); });
  audio.addEventListener("timeupdate", function(){
    if (dragging) return;
    if (audio.duration){
      var p = audio.currentTime / audio.duration;
      setArmAngle(REST_ANGLE + p * (END_ANGLE - REST_ANGLE));
      progressFill.style.width = (p * 100) + "%";
    }
    timeCur.textContent = fmtTime(audio.currentTime);
    saveState();
  });

  progressBar.addEventListener("click", function(e){
    var r = progressBar.getBoundingClientRect();
    var x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    if (audio.duration) audio.currentTime = x * audio.duration;
  });

  // the pin IS the play control: pick it up (lift the needle) to pause,
  // drag it and drop it (set the needle down) to play from that position
  pin.addEventListener("pointerdown", function(e){
    if (!started){ loadTrack(0, false); }
    dragging = true;
    overlay.classList.add("dragging-arm");
    pin.setPointerCapture(e.pointerId);
    audio.pause();
  });
  pin.addEventListener("pointermove", function(e){
    if (!dragging) return;
    var p = setArmAngle(angleFromPointer(e.clientX, e.clientY));
    progressFill.style.width = (p * 100) + "%";
    if (audio.duration){
      audio.currentTime = p * audio.duration;
      timeCur.textContent = fmtTime(audio.currentTime);
    }
  });
  pin.addEventListener("pointerup", function(){
    dragging = false;
    overlay.classList.remove("dragging-arm");
    if (audio.src) audio.play().catch(function(){});
    saveState();
  });
  pin.addEventListener("keydown", function(e){
    if (!audio.duration) return;
    var step = audio.duration * 0.02;
    if (e.key === "ArrowRight") audio.currentTime = Math.min(audio.duration, audio.currentTime + step);
    else if (e.key === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - step);
    else if (e.key === " " || e.key === "Enter"){
      e.preventDefault();
      if (audio.paused) audio.play().catch(function(){}); else audio.pause();
    }
  });

  function openPlayer(){
    overlay.hidden = false;
    requestAnimationFrame(function(){ overlay.classList.add("show"); });
    yueBtn.setAttribute("aria-expanded", "true");
    if (!started){ loadTrack(0, false); }
  }
  function closePlayer(){
    overlay.classList.remove("show");
    yueBtn.setAttribute("aria-expanded", "false");
    setTimeout(function(){ overlay.hidden = true; }, 450);
  }

  yueBtn.setAttribute("aria-haspopup", "dialog");
  yueBtn.setAttribute("aria-expanded", "false");
  yueBtn.addEventListener("click", function(){
    if (overlay.hidden) openPlayer(); else closePlayer();
  });
  closeBtn.addEventListener("click", closePlayer);
  backdrop.addEventListener("click", closePlayer);
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && !overlay.hidden) closePlayer();
  });

  /* ---------- resume from wherever the last page left off ---------- */
  function restoreState(){
    var raw, state;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch(e){ return; }
    if (!raw) return;
    try { state = JSON.parse(raw); } catch(e){ return; }
    if (!state || typeof state.track !== "number") return;

    current = ((state.track % TRACKS.length) + TRACKS.length) % TRACKS.length;
    var t = TRACKS[current];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    started = true;

    function resume(){
      if (state.time) audio.currentTime = state.time;
      if (audio.duration){
        var p = audio.currentTime / audio.duration;
        setArmAngle(REST_ANGLE + p * (END_ANGLE - REST_ANGLE));
        progressFill.style.width = (p * 100) + "%";
      }
      timeCur.textContent = fmtTime(audio.currentTime);
      if (state.playing) audio.play().catch(function(){ /* autoplay blocked — stays paused, right where it left off */ });
    }
    if (audio.readyState >= 1) resume();
    else audio.addEventListener("loadedmetadata", resume, { once:true });
  }

  restoreState();
  renderList();
  window.addEventListener("pagehide", saveState);
  document.addEventListener("visibilitychange", function(){
    if (document.visibilityState === "hidden") saveState();
  });
})();
