
Number.prototype.pad = function(size) {
    var s = String(this);
    while (s.length < (size || 2)) {s = "0" + s;}
    return s;
  }

function updateTimer() {
  future  = Date.parse("April 10, 2021 11:30:00");
  now     = new Date();
  diff    = future - now;

  days  = Math.floor( diff / (1000*60*60*24) );
  hours = Math.floor( diff / (1000*60*60) );
  mins  = Math.floor( diff / (1000*60) );
  secs  = Math.floor( diff / 1000 );

  d = days; dd=(d).pad(2);
  h = hours - days  * 24; h1 = h / 10; h0 = h % 10;hh=(h).pad(2);
  m = mins  - hours * 60; m1 = m / 10; m0 = m % 10;mm=(m).pad(2);
  s = secs  - mins  * 60; s1 = s / 10; s0 = s % 10;ss=(s).pad(2)

  document.getElementById("timer")
    .innerHTML =
      '<div>' + dd + '<span style="margin-top:-10px;">&#160;&#160;zile&#160;</span></div>' +
      '<div>' + hh + '<span style="margin-top:-10px;">&#160;&#160;&#160;&#160;ore&#160;</span></div>' +
      '<div>' + mm +'<span style="margin-top:-10px;">&#160;&#160;minute&#160;&#160;</span></div>' +
      '<div>' + ss +'<span style="margin-top:-10px;">&#160;&#160;secunde&#160;&#160;</span></div>' ;
}
setInterval('updateTimer()', 1000 );
