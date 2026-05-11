window.onload = function () {

  const secretCode = "meybelle";

  // LOGIN
  window.login = function () {

    const password =
      document.getElementById("password").value;

    if (password === secretCode) {

      document.getElementById("loginPage")
        .style.display = "none";

      document.getElementById("mainSite")
        .classList.remove("hidden");

    } else {

      document.getElementById("error")
        .innerText = "Wrong secret code 💔";
    }
  };

  // TABS
  window.showTab = function (id) {

    const tabs =
      document.querySelectorAll(".tab");

    tabs.forEach(tab => {
      tab.classList.remove("active");
    });

    document.getElementById(id)
      .classList.add("active");
  };

  // CONFESSIONS
  let confessions =
    JSON.parse(localStorage.getItem("confessions")) || [];

  renderConfessions();

  window.postConfession = function () {

    const input =
      document.getElementById("confessionInput");

    if (input.value.trim() === "") return;

    confessions.unshift(input.value);

    localStorage.setItem(
      "confessions",
      JSON.stringify(confessions)
    );

    input.value = "";

    renderConfessions();
  };

  function renderConfessions() {

    const list =
      document.getElementById("confessionList");

    list.innerHTML = "";

    confessions.forEach(text => {

      const div =
        document.createElement("div");

      div.className = "confession";

      div.innerHTML = `🖤 ${text}`;

      list.appendChild(div);
    });
  }

};