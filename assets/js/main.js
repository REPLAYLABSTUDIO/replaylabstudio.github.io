/* Replay Lab Studio — JS minimo.
   1) menu mobile  2) video YouTube caricati solo al clic (youtube-nocookie.com).
   Nessun cookie, nessun tracciamento, nessuna richiesta esterna prima del clic. */
(function () {
  "use strict";

  // --- Menu mobile ---
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // --- Video YouTube al clic ---
  // Ogni riquadro: <div class="yt" data-yt-id="ID_VIDEO" data-yt-title="Titolo">.
  // Se data-yt-id è vuoto, il riquadro resta un segnaposto "In arrivo".
  var boxes = document.querySelectorAll(".yt[data-yt-id]");
  Array.prototype.forEach.call(boxes, function (box) {
    var id = (box.getAttribute("data-yt-id") || "").trim();
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return;

    var title = box.getAttribute("data-yt-title") || "Video di Replay Lab Studio";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-play";
    btn.setAttribute("aria-label", "Riproduci il video: " + title + " (carica YouTube)");
    box.appendChild(btn);

    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
        "?autoplay=1&rel=0&playsinline=1";
      iframe.title = title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      box.innerHTML = "";
      box.appendChild(iframe);
      iframe.focus();
    });
  });
})();
