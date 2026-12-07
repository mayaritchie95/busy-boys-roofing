/* Busy Boys Roofing — site behaviour. Progressive enhancement only. */
(function () {
  "use strict";

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close menu when a link is clicked (mobile)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && window.innerWidth <= 940) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Sticky header shadow on scroll */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 10) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Back to top */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 600) toTop.classList.add("show");
      else toTop.classList.remove("show");
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Contact form — client-side validation + mailto fallback.
     NOTE: For live use, connect this form to a backend or form service
     (e.g. Formspree, Netlify Forms, or your host's mailer) that delivers
     submissions to info@busyboysroofing.com. The mailto fallback below
     lets the form work without a backend. */
  var forms = document.querySelectorAll("form[data-estimate-form]");
  forms.forEach(function (form) {
    // Honeypot: if filled, silently drop
    form.addEventListener("submit", function (e) {
      var hp = form.querySelector('input[name="company_website"]');
      if (hp && hp.value) { e.preventDefault(); return; }

      // If the form has a real action endpoint set, let it submit normally.
      if (form.getAttribute("action") && form.getAttribute("action") !== "#") {
        return;
      }

      // Otherwise, build a mailto as a graceful fallback.
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var get = function (n) {
        var el = form.querySelector('[name="' + n + '"]');
        return el ? el.value : "";
      };
      var lines = [
        "Name: " + get("name"),
        "Project Address: " + get("address"),
        "City / Postal Code: " + get("city"),
        "Phone: " + get("phone"),
        "Email: " + get("email"),
        "Requested Service: " + get("service"),
        "",
        "Message:",
        get("message")
      ];
      var subject = "Roofing Estimate Request — " + (get("name") || "Website");
      var body = encodeURIComponent(lines.join("\n"));
      window.location.href =
        "mailto:info@busyboysroofing.com?subject=" +
        encodeURIComponent(subject) + "&body=" + body;

      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent =
          "Opening your email app to send your request to info@busyboysroofing.com. " +
          "If nothing opens, please call us at (604) 418-5500.";
        status.focus();
      }
    });
  });

  /* Set current year in footer */
  var yr = document.querySelectorAll(".current-year");
  yr.forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Numbered services accordion */
  var svcHeads = document.querySelectorAll(".svc-row-head");
  svcHeads.forEach(function (head) {
    var body = head.nextElementSibling;
    head.addEventListener("click", function () {
      var open = head.getAttribute("aria-expanded") === "true";
      // close others
      svcHeads.forEach(function (h) {
        if (h !== head) {
          h.setAttribute("aria-expanded", "false");
          if (h.nextElementSibling) h.nextElementSibling.style.maxHeight = null;
        }
      });
      head.setAttribute("aria-expanded", open ? "false" : "true");
      if (body) body.style.maxHeight = open ? null : body.scrollHeight + "px";
    });
  });

  /* Fast, subtle scroll fade-ins */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll("[data-reveal], [data-reveal-group]");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();

// Reviews carousel arrows
(function(){
  var track=document.querySelector('.rv-track'); if(!track) return;
  document.querySelectorAll('[data-rv]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var card=track.querySelector('.rv'); var step=card?card.getBoundingClientRect().width+26:320;
      track.scrollBy({left:btn.getAttribute('data-rv')==='next'?step:-step,behavior:'smooth'});
    });
  });
})();

// Review pager dots
(function(){
  var track=document.querySelector('.rv-track'), dots=document.querySelector('.rv-dots');
  if(!track||!dots) return;
  var items=track.querySelectorAll('.rv');
  function perView(){ return window.innerWidth<760?1:2; }
  function build(){
    dots.innerHTML='';
    var pages=Math.ceil(items.length/perView());
    for(var i=0;i<pages;i++){
      var b=document.createElement('button'); b.type='button';
      b.setAttribute('aria-label','Show reviews page '+(i+1));
      (function(n){ b.addEventListener('click',function(){ var t=items[n*perView()]; if(t) track.scrollTo({left:t.offsetLeft-track.offsetLeft,behavior:'smooth'}); }); })(i);
      dots.appendChild(b);
    }
    update();
  }
  function update(){
    var w=track.scrollWidth-track.clientWidth, bs=dots.querySelectorAll('button');
    var idx=w>0?Math.round(track.scrollLeft/w*(bs.length-1)):0;
    bs.forEach(function(b,i){ b.setAttribute('aria-current', i===idx?'true':'false'); });
  }
  track.addEventListener('scroll',function(){ window.requestAnimationFrame(update); });
  window.addEventListener('resize',build);
  build();
})();
