const text = "Software Engineering Student";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.querySelector(".typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
window.onload = typeWriter;
