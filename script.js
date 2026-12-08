// Mobile menu
var mb=document.getElementById("menuBtn"),mn=document.getElementById("mobNav");
if(mb&&mn){mb.addEventListener("click",function(){var o=mb.getAttribute("aria-expanded")==="true";mb.setAttribute("aria-expanded",String(!o));mb.setAttribute("aria-label",o?"Open menu":"Close menu");mn.hidden=o;});}
// Back to top + year
var tt=document.getElementById("toTop");if(tt)tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
// Hero: rotate featured screenshots
var sl=document.querySelectorAll("#slides .slide");
if(sl.length>1&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var i=0;setInterval(function(){sl[i].classList.remove("on");i=(i+1)%sl.length;sl[i].classList.add("on");},3800);}
// Projects: category filter + search
var fb=document.querySelectorAll(".chip-b");
if(fb.length){
  var cards=document.querySelectorAll("#grid .work"),count=document.getElementById("count"),empty=document.getElementById("empty"),q=document.getElementById("q"),cat="All";
  function run(){var s=q.value.trim().toLowerCase(),n=0;
    cards.forEach(function(c){var ok=(cat==="All"||c.dataset.cat===cat)&&c.dataset.q.indexOf(s)>-1;c.hidden=!ok;if(ok)n++;});
    count.textContent=n+" "+(n===1?"project":"projects");empty.hidden=n!==0;}
  fb.forEach(function(b){b.addEventListener("click",function(){cat=b.dataset.cat;fb.forEach(function(x){x.setAttribute("aria-pressed",String(x===b));});run();});});
  q.addEventListener("input",run);
}

// WhatsApp Contact Form Integration

var f = document.getElementById("cform");

if (f) {
  f.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!f.reportValidity()) return;

    var name = f.elements["name"].value.trim();
    var email = f.elements["email"].value.trim();
    var company = f.elements["company"].value.trim();
    var requirement = f.elements["requirement"].value;
    var message = f.elements["message"].value.trim();

    // Replace with your WhatsApp number
    // Country code + number, without + or spaces
    var phone = "917972831810";

    var whatsappMessage =
      "NEW PORTFOLIO ENQUIRY\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Company: " + (company || "Not provided") + "\n" +
      "Requirement: " + requirement + "\n\n" +
      "Message:\n" + message;

    var whatsappURL =
      "https://wa.me/" + phone +
      "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}

