function getRadioValue() {
  const radio = document.querySelector("input[name='sample-value']:checked");
  alert(radio ? radio.value : "No radio button is currently selected!");
}