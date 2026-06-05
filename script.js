const ACCESS_KEY = "KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU";

const photosBlock = document.querySelector(".photos_block");

async function searchPhotos() {

    const query = document.getElementById("text").value.trim();

    if (!query) return;

    photosBlock.innerHTML = "<h2>Loading...</h2>";

    try {

        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${ACCESS_KEY}`
        );

        const data = await response.json();

        photosBlock.innerHTML = "";

        data.results.forEach(photo => {

            const img = document.createElement("img");

            img.src = photo.urls.regular;

            img.classList.add("photo");

            photosBlock.appendChild(img);
        });

    } catch (error) {

        photosBlock.innerHTML =
            "<h2>Ошибка при загрузке фото</h2>";

        console.log(error);
    }
}