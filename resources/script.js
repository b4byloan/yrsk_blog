const navigation = document.querySelector(".nav-container");
const navToggle = navigation.querySelector(".nav-toggle");

navToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const audioPlayers = document.querySelectorAll("audio");

audioPlayers.forEach((player) => {
  player.addEventListener("play", () => {
    audioPlayers.forEach((otherPlayer) => {
      if (otherPlayer !== player) {
        otherPlayer.pause();
      }
    });
  });
});


async function loadWikipediaSummary(title) {
  const box = document.querySelector("#wiki-summary");

  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent("Yorushika")}`;
    const response = await fetch(url, {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Wikipedia returned HTTP ${response.status}`);
    }

    const page = await response.json();

    // const heading = document.createElement("h2");
    // heading.textContent = page.title;

    // const description = document.createElement("p");
    // description.textContent = page.description || "";

    const summary = document.createElement("p");
    summary.textContent = page.extract || "No summary is available.";

    const attribution = document.createElement("a");
    attribution.href = page.content_urls?.desktop?.page || url;
    attribution.textContent = " ⇨ Read more on Wikipedia";
    attribution.target = "_blank";
    attribution.rel = "noopener noreferrer";

    const content = [summary];

    // if (page.thumbnail?.source) {
    //   const image = document.createElement("img");
    //   image.src = page.thumbnail.source;
    //   image.alt = page.title;
    //   image.style.maxWidth = "200px";
    //   content.push(image);
    // }

    content.push(attribution);
    box.replaceChildren(...content);

  } catch (error) {
    console.error("Could not load Wikipedia summary:", error);
    box.textContent = "The Wikipedia summary could not be loaded.";
  }
}

loadWikipediaSummary("Yorushika");




