import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
const nav = document.querySelector("nav");

lenis.on("scroll", (e) => {
  ScrollTrigger.update();
  if (e.direction === 1) {
    nav.style.transform = "translateY(-100%)";
  } else if (e.direction === -1) {
    nav.style.transform = "translateY(0)";
  }
});

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

const CONFIG = {
  waves: {
    base: { amp: 0.1, freq: 1.0, speed: 1.0, phase: 5.0 },
    flow: { amp: 0.15, freq: 5.0, speed: 5.0, phase: 10.0 },
    detail: { amp: 0.025, freq: 5.0, speed: 1.5, phase: 2.5 },
  },
  clipMax: 20,
  clipPower: 2,
};

const TOTAL_IMAGES = 11;
const IMAGE_BASE_HEIGHT = 375;
const ASPECT_RATIOS = ["3/2", "4/3", "5/4", "7/5"];

const spotlightImagesContainer = document.querySelector(".spotlight-images");

for (let i = 0; i < TOTAL_IMAGES; i++) {
  const imageItem = document.createElement("div");
  imageItem.classList.add("spotlight-image");

  const imageAspectRatio = ASPECT_RATIOS[i % ASPECT_RATIOS.length];
  imageItem.style.aspectRatio = imageAspectRatio;

  const shrinkStartIndex = Math.floor(TOTAL_IMAGES * 0.75);

  const shrinkFactor =
    i >= shrinkStartIndex
      ? (i - shrinkStartIndex + 1) / (TOTAL_IMAGES - shrinkStartIndex)
      : 0;

  const imageHeight = IMAGE_BASE_HEIGHT * (1 - shrinkFactor * 0.5);
  imageItem.style.height = `${Math.round(imageHeight)}px`;

  const img = document.createElement("img");
  img.src = `./assets/img${i + 1}.webp`;

  imageItem.appendChild(img);
  spotlightImagesContainer.appendChild(imageItem);
}

const imageItems = gsap.utils.toArray(".spotlight-image");

function updateImageSizes() {
  const sizeFactor = Math.min(window.innerWidth / 750, 1);

  imageItems.forEach((imageItem, i) => {
    const shrinkStartIndex = Math.floor(TOTAL_IMAGES * 0.75);
    const shrinkFactor =
      i >= shrinkStartIndex
        ? (i - shrinkStartIndex + 1) / (TOTAL_IMAGES - shrinkStartIndex)
        : 0;

    const imageHeight =
      IMAGE_BASE_HEIGHT * sizeFactor * (1 - shrinkFactor * 0.5);
    imageItem.style.height = `${Math.round(imageHeight)}px`;
  });
}

updateImageSizes();

// Robust SplitText implementation for alphabets
function splitTextToChars(selector) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((element) => {
    const lines = element.innerHTML.split("<br>");
    element.innerHTML = lines
      .map((line) => {
        const temp = document.createElement("div");
        temp.innerHTML = line;
        const text = temp.textContent;

        return `<div class="line-container">${text
          .split("")
          .map((char) =>
            char === " "
              ? '<span class="char-spacer">&nbsp;</span>'
              : `<span class="char-container"><span class="char">${char}</span></span>`,
          )
          .join("")}</div>`;
      })
      .join("<br>");
  });
}

splitTextToChars(".spotlight-title h1");

// Dynamic Navbar Color Toggle
ScrollTrigger.create({
  trigger: ".outro",
  start: "top 80px",
  onEnter: () => nav.classList.add("nav-light"),
  onLeaveBack: () => nav.classList.remove("nav-light"),
});

imageItems.forEach((imageItem, index) => {
  const normalizedIndex = index / (TOTAL_IMAGES - 1);

  // Character-by-character Reveal synced with Image 8 (index 7)
  if (index === 7) {
    const chars = gsap.utils.toArray(".spotlight-sidebar .char");
    const subtext = document.querySelector(".spotlight-sidebar p");
    const button = document.querySelector(".spotlight-sidebar .intro-button");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: imageItem,
        start: "top center",
        end: "bottom center",
        scrub: 1, // Smoothly link animation to scroll
      },
    });

    tl.to(chars, {
      y: "0%",
      stagger: 1 / chars.length,
      ease: "power2.out",
    }).to(
      [subtext, button],
      {
        opacity: 1,
        ease: "power2.out",
      },
      "-=0.5",
    );
  }

  ScrollTrigger.create({
    trigger: imageItem,
    start: "top bottom",
    end: "bottom top",
    onUpdate: ({ progress }) => {
      const { base, flow, detail } = CONFIG.waves;
      const vw = window.innerWidth;

      const baseWave = Math.sin(
        normalizedIndex * base.freq + (1 - progress) * base.speed + base.phase,
      );

      const flowWave =
        0.5 +
        Math.sin(
          normalizedIndex * flow.freq + flow.phase + progress * flow.speed,
        );

      const detailWave =
        0.5 +
        Math.sin(
          normalizedIndex * detail.freq +
          detail.phase +
          progress * detail.speed,
        );

      const translateX =
        vw * 0.05 +
        baseWave * vw * base.amp +
        flowWave * vw * flow.amp +
        detailWave * vw * detail.amp;

      const centerOffset = Math.abs(progress - 0.5) * 2;

      const clipAmount =
        Math.pow(centerOffset, CONFIG.clipPower) * CONFIG.clipMax;

      imageItem.style.translate = `${translateX}px`;
      imageItem.style.clipPath = `inset(0 ${clipAmount}% 0 ${clipAmount}%)`;
    },
  });
});

window.addEventListener("resize", () => {
  updateImageSizes();
  ScrollTrigger.refresh();
});