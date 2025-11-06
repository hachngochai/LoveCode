"use strict";

var yourDate = new Date("2025-09-03T00:00:00"),
    // list các tên âm thanh có trong thư mục
music = ['nguoiamphu', 'noinaycoanh'];
document.addEventListener('DOMContentLoaded', function () {
  var rootTime = document.querySelector("time");
  document.querySelector("anni").textContent = "".concat(yourDate.getDate() > 9 ? yourDate.getDate() : "0" + yourDate.getDate(), " - ").concat(yourDate.getMonth() > 8 ? yourDate.getMonth() + 1 : "0" + (yourDate.getMonth() + 1), " - ").concat(yourDate.getFullYear());
  document.querySelector("date").textContent = Math.floor(Math.floor((new Date() - yourDate) / 1000) / 60 / 60 / 24) + "DAYS";

  function olock() {
    var today = new Date(),
        hrs = Math.floor(Math.floor((today - yourDate) / 1000) / 60 / 60) % 24,
        min = Math.floor(Math.floor((today - yourDate) / 1000) / 60) % 60,
        sec = Math.floor((today - yourDate) / 1000) % 60;
    rootTime.textContent = "".concat(hrs > 9 ? hrs : "0" + hrs, ": ").concat(min > 9 ? min : "0" + min, " :  ").concat(sec > 9 ? sec : "0" + sec, " ");
  }

  olock();
  var timer = setInterval(function () {
    olock();
  }, 1000); // random nhạc sau khi tải lại web

  document.querySelector("audio").setAttribute("src", "music/".concat(music[Math.floor(Math.random() * music.length)], ".mp3"));
  document.getElementsByTagName("body")[0].insertAdjacentHTML("beforeend", "<div id='mask'></div>");
}, false);
//# sourceMappingURL=app.dev.js.map
