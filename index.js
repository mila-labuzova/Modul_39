const button = document.querySelector(".button");
const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");
const error = document.querySelector(".error")


const URL = "https://api.thecatapi.com/v1/images/search?limit=10";


const loadPhotos = async () => {
  loader.style.display = "block";
  gallery.innerHTML = "";

  try {

    let json = await fetch(URL);

    if (!json.ok) {
      throw new Error("Ошибка загрузки данных");
    }

    let data = await json.json();

    data.forEach((elem) => {
      const img = document.createElement("img");
      img.src = elem.url;
      img.alt = "Котик";
      gallery.appendChild(img);
    })

  } catch(e) {

    error.textContent = e.message;

  } finally {

    loader.style.display = "none";

  }
}


button.addEventListener("click", loadPhotos);
