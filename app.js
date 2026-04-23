<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2685.4">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">function calc(){</p>
<p class="p2"><br></p>
<p class="p1">let soil = document.getElementById("soil").value;</p>
<p class="p1">let rain = Number(document.getElementById("rain").value);</p>
<p class="p1">let gw = Number(document.getElementById("gw").value);</p>
<p class="p2"><br></p>
<p class="p1">// pinnase mõju</p>
<p class="p1">let soilFactor = 0.3;</p>
<p class="p1">if(soil === "savi") soilFactor = 0.7;</p>
<p class="p1">if(soil === "turvas") soilFactor = 0.9;</p>
<p class="p2"><br></p>
<p class="p1">// sademed</p>
<p class="p1">let rainFactor = rain / 800;</p>
<p class="p1">if(rainFactor &gt; 1) rainFactor = 1;</p>
<p class="p2"><br></p>
<p class="p1">// põhjavesi</p>
<p class="p1">let gwFactor = gw &lt; 40 ? 1 : gw &lt; 80 ? 0.6 : 0.3;</p>
<p class="p2"><br></p>
<p class="p1">// indeks</p>
<p class="p1">let score = Math.round(((soilFactor + rainFactor + gwFactor) / 3) * 100);</p>
<p class="p2"><br></p>
<p class="p1">let msg = "";</p>
<p class="p1">if(score &gt; 70) msg = "🔴 Kõrge kuivendusvajadus";</p>
<p class="p1">else if(score &gt; 40) msg = "🟡 Keskmine kuivendusvajadus";</p>
<p class="p1">else msg = "🟢 Madal kuivendusvajadus";</p>
<p class="p2"><br></p>
<p class="p1">document.getElementById("result").innerHTML =</p>
<p class="p1">"Indeks: " + score + "/100&lt;br&gt;" + msg;</p>
<p class="p2"><br></p>
<p class="p1">}</p>
</body>
</html>
