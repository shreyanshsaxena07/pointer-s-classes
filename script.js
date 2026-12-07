document.getElementById("form").onsubmit = function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let msg = document.getElementById("msg");

  if (name == "") {
    msg.innerText = "Please enter your name";
  } else if (phone.length != 10 || isNaN(phone)) {
    msg.innerText = "Phone number must be 10 digits";
  } else {
    msg.innerText = "Thanks " + name + "! We will call you soon.";
  }
};