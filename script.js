// Mobile menu
var mb=document.getElementById("menuBtn"),mn=document.getElementById("mobNav");
if(mb&&mn){mb.addEventListener("click",function(){var o=mb.getAttribute("aria-expanded")==="true";mb.setAttribute("aria-expanded",String(!o));mb.setAttribute("aria-label",o?"Open menu":"Close menu");mn.hidden=o;});}
// Back to top + year
var tt=document.getElementById("toTop");if(tt)tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
// Project category filter (projects page)
var fb=document.querySelectorAll(".filter-btn");
if(fb.length){
  var cards=document.querySelectorAll("#grid .website-card"),count=document.getElementById("count"),empty=document.getElementById("empty");
  fb.forEach(function(b){b.addEventListener("click",function(){
    var c=b.getAttribute("data-cat"),n=0;
    fb.forEach(function(x){var on=x===b;x.setAttribute("aria-pressed",String(on));x.classList.toggle("btn-ink",on);x.classList.toggle("btn-quiet",!on);});
    cards.forEach(function(card){var show=c==="All Work"||card.getAttribute("data-cat")===c;card.hidden=!show;if(show)n++;});
    count.textContent=n+" "+(n===1?"project":"projects");
    empty.hidden=n!==0;
  });});
}
// Contact form (same behaviour as the original: not connected yet)
var f=document.getElementById("cform");
if(f){f.addEventListener("submit",function(e){e.preventDefault();var n=document.getElementById("notice");n.textContent="Your message has not been sent. Contact details are being added — please check back soon.";n.hidden=false;});}
