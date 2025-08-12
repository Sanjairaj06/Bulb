function toggleTube() {
  const tube = document.getElementById("tube");
  const toggle = document.getElementById("toggleSwitch");

  if (toggle.checked) {
    tube.classList.add("on");
  } else {
    tube.classList.remove("on");
  }
}
