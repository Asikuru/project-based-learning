const form = document.querySelector(".top-banner form");
const input = form.querySelector("input");
const msg = form.querySelector(".msg");
const list = document.querySelector(".ajax-section .cities");

const apiKey = "5b89537045dbc962aff4edac3b44025a ";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let inputVal = input.value.trim();

  if (!inputVal) {
    return;
  }

  const listItems = list.querySelectorAll(".city");
  const listItemsArray = Array.from(listItems);

  if (listItemsArray.length > 0) {
    const filteredArray = listItemsArray.filter((el) => {
      let content = "";

      if (inputVal.includes(",")) {
        if (inputVal.split(",")[1].trim().length > 2) {
          inputVal = inputVal.split(",")[0].trim();
          content = el.querySelector(".city-name span").textContent.toLowerCase();
        } else {
          content = el.querySelector(".city-name").dataset.name.toLowerCase();
        }
      } else {
        content = el.querySelector(".city-name span").textContent.toLowerCase();
      }

      return content === inputVal.toLowerCase();
    });

    if (filteredArray.length > 0) {
      msg.textContent = `You already know the weather for ${
        filteredArray[0].querySelector(".city-name span").textContent
      } ...otherwise be more specific by providing the country code as well 😉`;

      form.reset();
      input.focus();
      return;
    }
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    inputVal
  )}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((data) => {
      const { main, name, sys, weather } = data;
      const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

      const li = document.createElement("li");
      li.classList.add("city");
      const markup = `
        <h2 class="city-name" data-name="${name},${sys.country}">
          <span>${name}</span>
          <sup>${sys.country}</sup>
        </h2>
        <div class="city-temp">${Math.round(main.temp)}<sup>°C</sup></div>
        <figure>
          <img class="city-icon" src="${icon}" alt="${weather[0].main}">
          <figcaption>${weather[0].description}</figcaption>
        </figure>
      `;
      li.innerHTML = markup;
      list.appendChild(li);

      msg.textContent = "";
      form.reset();
      input.focus();
    })
    .catch(() => {
      msg.textContent = "Please search for a valid city 😩";
    });
});
