(function(){
  "use strict";

  var toggle = document.getElementById("langToggle");
  var menu   = document.getElementById("langMenu");

  function markCurrent(code){
    document.querySelectorAll(".lang-menu .lang-link[data-lang]").forEach(function(btn){
      btn.classList.toggle("current", btn.getAttribute("data-lang") === code);
    });
  }

  toggle.addEventListener("click", function(){
    var willOpen = menu.hidden;
    menu.hidden = !willOpen;
    toggle.setAttribute("aria-expanded", String(willOpen));
  });

  menu.querySelectorAll(".lang-link[data-lang]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var code = btn.getAttribute("data-lang");
      setLanguage(code);
      markCurrent(code);
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function(e){
    if (!e.target.closest(".lang-bar") && !menu.hidden){
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("DOMContentLoaded", function(){
    var active = (window.getSavedLanguage && getSavedLanguage())
              || (window.detectLanguage && detectLanguage())
              || "en-GB";
    markCurrent(active);
  });

  requestAnimationFrame(function(){ document.body.classList.add("ready"); });
})();

(function(){
  "use strict";


  var CASES = [
    {
      code:"P-01",
      theme:"blue",
      filled:true,
      shortName:"CMOS Op-Amp",
      fileName:"CMOS Operational Amplifier Design & Simulation",
      role:"Circuit Design & Simulation",
      time:"01/2026 – 02/2026",
      status:"completed",
      skills:["Cadence Virtuoso","Simulation"],
      briefing:[
        "Designed a two-stage CMOS op-amp in Cadence Virtuoso (gpdk045), incorporating current mirror biasing, differential input pair and common-source output stage; tuned device parameters to optimise bias current and open-loop gain, then packaged the design as a reusable symbol.",
        "Built DC, AC and transient testbenches; analysed open-loop gain, gain-bandwidth product, phase margin and gain margin across 1 Hz–1 GHz to verify closed-loop stability.",
        "Introduced Miller compensation capacitor between the output and differential stages; swept capacitor value to achieve a phase margin of ~45°, then characterised AC and transient responses under varying load conditions."
      ],
      slideLink:null,
      photos:[
        { src:"../photo/projects/p1-cmos-opamp.jpg", alt:"Cadence Virtuoso schematic, layout and simulation results on a lab monitor", rot:-3 }
      ],
      greenTag:"CASE CLOSED — FEB 2026",
      greenNotes:[
        "Miller cap saved the phase margin.",
        "Bias currents took three tries to land.",
        "Next time: sweep more corners before calling it done."
      ]
    },
    { code:"P-02", theme:"red", filled:false },
    { code:"P-03", theme:"purple", filled:false },
    { code:"P-04", theme:"green", filled:false },
    { code:"P-05", theme:"grey", filled:false },
    { code:"P-06", theme:"orange", filled:false },
    { code:"P-07", theme:"pink", filled:false },
    { code:"P-08", theme:"olive", filled:false }
  ];

  var CHECK_SVG = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 4.6"/></svg>';

  /* metal fold-back clip binding the paper stack along its left edge */
  var CLIP_SVG =
    '<svg class="pen-svg" viewBox="0 0 28 96" preserveAspectRatio="xMidYMid meet">'+
      '<defs><linearGradient id="clipGrad" x1="0" y1="0" x2="1" y2="0">'+
        '<stop offset="0" stop-color="#f5f5f5"/>'+
        '<stop offset=".5" stop-color="#b9bbc0"/>'+
        '<stop offset="1" stop-color="#7c7e82"/>'+
      '</linearGradient></defs>'+
      '<rect x="3" y="2" width="22" height="92" rx="11" fill="url(#clipGrad)" stroke="#5c5e61" stroke-width="1"/>'+
      '<rect x="6" y="15" width="16" height="3" rx="1.5" fill="#5c5e61" opacity=".6"/>'+
      '<rect x="6" y="46" width="16" height="3" rx="1.5" fill="#5c5e61" opacity=".6"/>'+
      '<rect x="6" y="77" width="16" height="3" rx="1.5" fill="#5c5e61" opacity=".6"/>'+
    '</svg>';

  var WARN_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3 L22 20 L2 20 Z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>';

  var TOPOLOGY_SVG = '<svg viewBox="0 0 80 40" width="66" height="33"><polygon points="6,6 6,34 32,20" fill="none" stroke="#241f14" stroke-width="2"/><text x="9" y="17" font-size="8" fill="#241f14">&#8722;</text><text x="9" y="30" font-size="8" fill="#241f14">+</text><line x1="32" y1="20" x2="70" y2="20" stroke="#241f14" stroke-width="2"/><path d="M50 20 C50 4, 20 4, 14 12" fill="none" stroke="#241f14" stroke-width="1.3" stroke-dasharray="2 2"/><line x1="34" y1="8" x2="34" y2="14" stroke="#241f14" stroke-width="2"/><line x1="38" y1="8" x2="38" y2="14" stroke="#241f14" stroke-width="2"/></svg>';

  function el(tag, cls, html){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function clampNum(v, min, max){ return Math.min(max, Math.max(min, v)); }

  /* ---------- front cover ---------- */
  function buildFront(c){
    var front = el("div","case-front");
    var body = el("div","case-front__body");
    body.innerHTML =
      '<div class="case-front__back">'+
        '<div class="case-front__tab">'+(c.shortName || c.code)+'</div>'+
      '</div>'+
      '<div class="case-front__face">'+
        '<div class="case-front__face-core">'+
          '<div class="file-tag">'+
            '<div class="file-tag__row">File Name</div>'+
            '<div class="file-tag__name'+(c.filled?'':' is-empty')+'">'+(c.filled ? c.fileName : '— reserved —')+'</div>'+
            '<div class="file-tag__ref">Ref. '+c.code+'</div>'+
          '</div>'+
          '<div class="green-tag">'+(c.filled ? c.greenTag : 'STATUS: —')+'</div>'+
          '<div class="case-front__notes'+(c.filled ? '' : ' is-empty')+'">'+
            (c.filled
              ? c.greenNotes.map(function(n){ return '<p>'+n+'</p>'; }).join('')
              : '<p>Space kept for the next case.</p>')+
          '</div>'+
        '</div>'+
      '</div>'+
      '<div class="stamp">Confidential</div>';
    front.appendChild(body);
    return front;
  }

  /* ---------- open spread ---------- */
  function statusMarkup(status){
    if (status === "completed"){
      return '<span class="status-completed">'+CHECK_SVG+' Completed</span>';
    }
    return '<span class="status-ongoing"><span class="status-dot"></span> Ongoing</span>';
  }

  function buildSpread(c){
    var left = el("div","spread__page spread__page--left");
    var isPhoneLayout = window.matchMedia("(max-width:640px)").matches;
    var photos = [];
    if (c.filled && c.photos && c.photos.length){
      c.photos.forEach(function(p, i){
        var ph = el("div","draggable-photo");
        ph.dataset.baseTopPct = 14 + i*32;
        ph.dataset.baseLeftPct = (isPhoneLayout ? 48 : 40) + i*20;
        ph.dataset.rot = p.rot || (i % 2 === 0 ? -3 : 2);
        ph.innerHTML = '<img src="'+p.src+'" alt="'+(p.alt||'')+'" draggable="false">';
        photos.push(ph);
      });
    } else {
      var photosBox = el("div","spread__photos");
      photosBox.appendChild(el("div","photo-empty","Photos will be dragged in here."));
      left.appendChild(photosBox);
    }
    var noteCardEl = null, slideNoteEl = null;
    if (c.filled){
      noteCardEl = el("div","spread__note-card",
        '<div class="note-title">Topology</div>'+TOPOLOGY_SVG+
        '<div class="note-caption">Two-stage · Miller-compensated</div>');
      noteCardEl.dataset.rot = 2.5;

      left.appendChild(el("div","spread__hangtag",
        '<div class="tag-title">Note</div>'+
        '<div class="tag-icon">'+WARN_SVG+'</div>'+
        '<div>Phase margin under 45&deg;? Add the Miller cap first.</div>'));

      var slideNote = c.slideLink
        ? '<strong>Slides —</strong> <a href="'+c.slideLink+'" target="_blank" rel="noopener">'+c.slideLink+'</a>'
        : '<span>Slides.</span>';
      slideNoteEl = el("div","spread__slide-note"+(c.slideLink ? '' : ' is-empty'), slideNote);
      slideNoteEl.dataset.rot = -1;
    }

    var right = el("div","spread__page spread__page--right");

    if (c.filled){
      var paper1 = el("div","paper paper--1");
      paper1.dataset.rot = -0.5;
      var table =
        '<table class="case-table">'+
          '<tr><th>Project name</th><td>'+c.fileName+'</td></tr>'+
          '<tr><th>Role</th><td>'+c.role+'</td></tr>'+
          '<tr><th>Time</th><td>'+c.time+'</td></tr>'+
          '<tr><th>Status</th><td>'+statusMarkup(c.status)+'</td></tr>'+
        '</table>';
      var skills = '<div class="skills-row">'+c.skills.map(function(s){ return '<span class="skill-block">'+s+'</span>'; }).join('')+'</div>';
      var briefing = '<ol class="briefing">'+c.briefing.map(function(b,i){
        return '<li class="briefing-item"><span class="num">'+(i+1)+'.</span><span>'+b+'</span></li>';
      }).join('')+'</ol>';
      paper1.innerHTML = table + skills + briefing;
      /* paper2 (the overflow sheet) is NOT built here — it's only created in
         openCase() if paper1's content actually overflows its fixed height.
         No overflow, no second page. */

      var clip = el("div","spread__clip"); clip.innerHTML = CLIP_SVG;
    } else {
      right.appendChild(el("div","empty-case-note","This case is still being compiled — check back soon."));
    }

    right.appendChild(el("div","spread__tab",(c.shortName || c.code)));

    var frag = document.createDocumentFragment();
    frag.appendChild(left);
    frag.appendChild(right);
    /* clip, paper1, the topology card, the slide-note and the photo(s) are all
       appended as their own top-level siblings (not nested in either page), so
       neither page's clip-path can clip them off, and their resting z-index
       (see CSS: clip > paper1 > paper2 > slide-note > note-card > photo > pages)
       can be compared directly against each other and the pages, instead of
       being trapped inside .spread__page--left/right's own stacking context.
       Positioned in openCase(). */
    if (clip) frag.appendChild(clip);
    if (paper1) frag.appendChild(paper1);
    if (slideNoteEl) frag.appendChild(slideNoteEl);
    if (noteCardEl) frag.appendChild(noteCardEl);
    photos.forEach(function(ph){ frag.appendChild(ph); });
    return { frag:frag, right:right, left:left, clip:clip, paper1:paper1, noteCard:noteCardEl, slideNote:slideNoteEl, photos:photos };
  }

  /* Moves briefing items that don't fit in paper1's (now fixed) height into a
     second sheet — but only builds/returns that sheet if there's actually
     overflow. No overflow, no second page. */
  function paginateOverflow(paper1, maxH){
    var list = paper1.querySelector(".briefing");
    if (!list) return null;
    /* maxH is passed in from openCase() as the real page height — a flat constant
       here would be meaningless once desktop (tall portrait) and mobile (short
       landscape) pages can be wildly different sizes. */
    var overflowFrag = document.createDocumentFragment();
    var guard = 0;
    while (paper1.scrollHeight > maxH && list.children.length > 1 && guard < 20){
      overflowFrag.insertBefore(list.lastElementChild, overflowFrag.firstChild);
      guard++;
    }
    if (!overflowFrag.childNodes.length) return null;
    var paper2 = el("div","paper paper--2");
    paper2.dataset.rot = 0;
    var overflowBox = el("div","overflow-briefing");
    overflowBox.appendChild(overflowFrag);
    paper2.appendChild(overflowBox);
    return paper2;
  }

  /* ---------- drag (mouse + touch) ---------- */
  function attachDrag(el, opts){
    opts = opts || {};
    var clamp = !!opts.clamp;
    var bounds = opts.bounds || 460;
    var boundsX = opts.boundsX || [-bounds, bounds]; /* [min,max] — asymmetric range, e.g. for something pinned on one side */
    var boundsY = opts.boundsY || [-bounds, bounds];
    var axis = opts.axis || null; /* 'x' or 'y' — locks movement to one axis, for things pinned/clamped on the other */
    var onTap = opts.onTap;
    var rot = parseFloat(el.dataset.rot || 0);
    var dx = 0, dy = 0;
    var dragging = false, activeId = null;
    var startDx = 0, startDy = 0, startX = 0, startY = 0, moved = 0;

    function apply(){
      el.style.transform = "translate("+dx+"px,"+dy+"px) rotate("+rot+"deg)";
    }
    apply();

    el.addEventListener("pointerdown", function(e){
      if (activeId !== null) return;
      activeId = e.pointerId;
      el.setPointerCapture(e.pointerId);
      el.classList.remove("returning");
      el.classList.add("dragging");
      dragging = true; moved = 0;
      startDx = dx; startDy = dy;
      startX = e.clientX; startY = e.clientY;
    });

    el.addEventListener("pointermove", function(e){
      if (!dragging || e.pointerId !== activeId) return;
      if (axis !== "y") dx = clampNum(startDx + (e.clientX - startX), boundsX[0], boundsX[1]);
      if (axis !== "x") dy = clampNum(startDy + (e.clientY - startY), boundsY[0], boundsY[1]);
      moved = Math.max(moved, Math.hypot(e.clientX - startX, e.clientY - startY));
      apply();
    });

    function endPointer(e){
      if (e.pointerId !== activeId) return;
      activeId = null;
      dragging = false;
      el.classList.remove("dragging");
      var near = Math.hypot(dx, dy) < 34;
      if (clamp && near){
        el.classList.add("returning");
        dx = 0; dy = 0;
        apply();
        el.classList.remove("loose");
      } else if (!near){
        /* stays elevated (see .loose z-index rules) even for clamp:false elements
           like photos/topology, which never snap back — "moved" and "on top" are
           independent of whether the element also snaps home when dropped near it */
        el.classList.add("loose");
      }
      if (onTap && moved < 8) onTap();
    }
    el.addEventListener("pointerup", endPointer);
    el.addEventListener("pointercancel", endPointer);
  }

  /* ---------- render closed row ---------- */
  var caseRow = document.getElementById("caseRow");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  CASES.forEach(function(c, i){
    var caseEl = el("div","case theme-"+(c.theme || "blue"));
    caseEl.tabIndex = 0;
    caseEl.setAttribute("role","button");
    caseEl.setAttribute("aria-label", c.filled ? "Case "+c.code+": "+c.fileName : "Case "+c.code+": reserved");

    var spine = el("div","case-spine");
    spine.innerHTML = '<span class="case-spine__code">'+c.code+'</span>';
    caseEl.appendChild(spine);
    caseEl.appendChild(buildFront(c));
    caseRow.appendChild(caseEl);

    function closeAllPreviews(){
      document.querySelectorAll(".case.is-previewing").forEach(function(o){
        if (o !== caseEl) o.classList.remove("is-previewing");
      });
    }

    caseEl.addEventListener("click", function(e){
      if (canHover){
        openCase(i);
        return;
      }
      if (!caseEl.classList.contains("is-previewing")){
        closeAllPreviews();
        caseEl.classList.add("is-previewing");
      } else {
        openCase(i);
      }
    });

    caseEl.addEventListener("keydown", function(e){
      if (e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openCase(i);
      }
    });
  });

  document.addEventListener("click", function(e){
    if (!e.target.closest(".case")){
      document.querySelectorAll(".case.is-previewing").forEach(function(o){ o.classList.remove("is-previewing"); });
    }
  });

  /* ---------- overlay open/close ---------- */
  var overlay = document.getElementById("caseOverlay");
  var spreadEl = document.getElementById("caseSpread");
  var backdrop = document.getElementById("caseBackdrop");
  var closeBtn = document.getElementById("caseClose");

  function openCase(i){
    var c = CASES[i];
    spreadEl.className = "spread theme-"+(c.theme || "blue"); /* reset each open — otherwise the previous case's theme class would linger */
    spreadEl.innerHTML = "";
    var built = buildSpread(c);
    spreadEl.appendChild(built.frag);
    overlay.hidden = false;
    document.documentElement.classList.add("no-scroll");

    requestAnimationFrame(function(){
      if (c.filled){
        var paper2 = null;
        if (built.paper1){
          var rightRect = built.right.getBoundingClientRect();
          var leftRect = built.left.getBoundingClientRect();
          var spreadRect = spreadEl.getBoundingClientRect();
          var pageLeft = rightRect.left - spreadRect.left;
          var pageTop = rightRect.top - spreadRect.top;
          var pageW = rightRect.width, pageH = rightRect.height;
          var slotLeft = pageLeft + pageW*0.05; /* (100% - 95%)/2, centered within the page */
          var slotWidth = pageW*0.95;

          if (built.clip){
            var isPhoneLayout = window.matchMedia("(max-width:640px)").matches;
            if (isPhoneLayout){
              built.clip.style.left = (pageLeft + pageW/2)+"px";
              built.clip.style.top = (pageTop - 5)+"px";
            } else {
              built.clip.style.left = (pageLeft - 5)+"px";
              built.clip.style.top = (pageTop + pageH/2)+"px";
            }
          }

          built.paper1.style.left = slotLeft+"px";
          built.paper1.style.width = slotWidth+"px";
          built.paper1.style.top = (pageTop+6)+"px";

          paper2 = paginateOverflow(built.paper1, pageH); /* only built if paper1's content overflows the actual page height */
          var paper1H = built.paper1.offsetHeight; /* measured AFTER pagination trims it, so it reflects the final content */
          var stackH = paper1H;
          if (paper2){
            paper2.style.left = slotLeft+"px";
            paper2.style.width = slotWidth+"px";
            paper2.style.top = (pageTop+44)+"px";
            spreadEl.appendChild(paper2);
            stackH = Math.max(paper1H, 38 + paper2.offsetHeight);
          }
          var centerOffset = Math.max(0, (pageH - stackH) / 2);
          built.paper1.style.top = (pageTop+6+centerOffset)+"px";
          if (paper2) paper2.style.top = (pageTop+44+centerOffset)+"px";

        }

        var leftPageLeft = 0, leftPageTop = 0, leftPageW = 0, leftPageH = 0;
        if (built.left){
          var leftRect2 = built.left.getBoundingClientRect();
          var spreadRect2 = spreadEl.getBoundingClientRect();
          leftPageLeft = leftRect2.left - spreadRect2.left;
          leftPageTop = leftRect2.top - spreadRect2.top;
          leftPageW = leftRect2.width;
          leftPageH = leftRect2.height;
        }

        if (built.slideNote){
          built.slideNote.style.left = (leftPageLeft + leftPageW*0.02)+"px";
          built.slideNote.style.width = (leftPageW*0.60)+"px";
          built.slideNote.style.top = (leftPageTop + leftPageH*0.58)+"px";
        }

        if (built.noteCard){
          built.noteCard.style.left = (leftPageLeft + leftPageW*0.09)+"px";
          built.noteCard.style.width = Math.min(leftPageW*0.62, 176)+"px";
          /* was left:9%/bottom:5% — height depends on content, so measure after
             sizing it, then anchor from the page's bottom edge like the CSS did */
          var noteCardH = built.noteCard.offsetHeight;
          built.noteCard.style.top = (leftPageTop + leftPageH*0.95 - noteCardH)+"px";
        }

        built.photos.forEach(function(ph){
          ph.style.left = (leftPageLeft + leftPageW*(parseFloat(ph.dataset.baseLeftPct)/100))+"px";
          ph.style.top = (leftPageTop + leftPageH*(parseFloat(ph.dataset.baseTopPct)/100))+"px";
        });

        /* unrestricted drag range for paper and photos — the only remaining
           "boundary" is the snap-back-home motion (clamp:true) on the paper */
        var unbound = [-99999, 99999];
        spreadEl.querySelectorAll(".draggable-photo").forEach(function(p){
          attachDrag(p, { clamp:false, boundsX:unbound, boundsY:unbound });
        });
        spreadEl.querySelectorAll(".paper").forEach(function(p){
          attachDrag(p, { clamp:true, boundsX:unbound, boundsY:unbound, onTap: canHover ? null : function(){ openPageZoom(p); } });
        });
        spreadEl.querySelectorAll(".spread__slide-note").forEach(function(p){
          attachDrag(p, { clamp:true, axis:"y", boundsY:[-60, 60] }); /* only element that keeps a real boundary, by design — up/down only */
        });
        spreadEl.querySelectorAll(".spread__note-card").forEach(function(p){
          attachDrag(p, { clamp:false, boundsX:unbound, boundsY:unbound });
        });
      }
    });
  }

  function closeCase(){
    overlay.hidden = true;
    document.documentElement.classList.remove("no-scroll");
    spreadEl.innerHTML = "";
  }

  backdrop.addEventListener("click", closeCase);
  closeBtn.addEventListener("click", closeCase);
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && !overlay.hidden) closeCase();
  });

  /* ---------- tap-to-enlarge a page (phone/tablet) ---------- */
  var pageZoom = document.getElementById("pageZoom");
  var pageZoomCard = document.getElementById("pageZoomCard");
  var pageZoomBackdrop = document.getElementById("pageZoomBackdrop");
  var pageZoomClose = document.getElementById("pageZoomClose");

  function openPageZoom(paperEl){
    pageZoomCard.innerHTML = paperEl.innerHTML;
    pageZoom.hidden = false;
  }
  function closePageZoom(){
    pageZoom.hidden = true;
    pageZoomCard.innerHTML = "";
  }
  pageZoomBackdrop.addEventListener("click", closePageZoom);
  pageZoomClose.addEventListener("click", closePageZoom);
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && !pageZoom.hidden) closePageZoom();
  });
})();
