// ^ Write your JavaScript code here

var heroSection = document.getElementById("hero-section");
var about = document.getElementById("about");
var portfolio = document.getElementById("portfolio");
var experience = document.getElementById("experience");
var testimonials = document.getElementById("testimonials");
var contact = document.getElementById("contact");

var link = document.querySelectorAll(".nav-links a");

var heroSectionBtn = document.querySelector("[href='#hero-section']");
var aboutBtn = document.querySelector("[href='#about']");
var portfolioBtn = document.querySelector("[href='#portfolio']");
var experienceBtn = document.querySelector("[href='#experience']");
var testimonialsBtn = document.querySelector("[href='#testimonials']");
var contactBtn = document.querySelector("[href='#contact']");

// var nav = document.querySelector(".nav-links a");

// var Link = allLinks.querySelectorAll("a");

// console.log(allLinks);

var sections = document.querySelectorAll("section");

// console.log(section);

// var activeLink = allLinks.querySelector(".active");

// console.log(scrolling);

var currentlink = 0;
var currentsection = 0;

for (var i = 0; i < link.length; i++) {
  // currentlink = link[0]

  link[i].classList.remove("active");

  link[i].addEventListener("click", function (e) {
    if (!e.target) {
      return;
    }

    for (var x = 0; x < link.length; x++) {
      link[x].classList.remove("active");
    }

    e.target.classList.add("active");
  });
}

window.addEventListener("scroll", function (e) {
  // currentsection = sections[0]

  if (
    window.scrollY >= heroSection.offsetTop &&
    window.scrollY < about.offsetTop
  ) {
    heroSectionBtn.classList.add("active");
    aboutBtn.classList.remove("active");
    portfolioBtn.classList.remove("active");
    experienceBtn.classList.remove("active");
    testimonialsBtn.classList.remove("active");
    contactBtn.classList.remove("active");
  } else if (
    window.scrollY >= about.offsetTop &&
    window.scrollY < portfolio.offsetTop
  ) {
    aboutBtn.classList.add("active");
    heroSectionBtn.classList.remove("active");
    portfolioBtn.classList.remove("active");
    experienceBtn.classList.remove("active");
    testimonialsBtn.classList.remove("active");
    contactBtn.classList.remove("active");
  } else if (
    window.scrollY >= portfolio.offsetTop &&
    window.scrollY < experience.offsetTop
  ) {
    portfolioBtn.classList.add("active");
    aboutBtn.classList.remove("active");
    heroSectionBtn.classList.remove("active");
    experienceBtn.classList.remove("active");
    testimonialsBtn.classList.remove("active");
    contactBtn.classList.remove("active");
  } else if (
    window.scrollY >= experience.offsetTop &&
    window.scrollY < testimonials.offsetTop
  ) {
    experienceBtn.classList.add("active");
    aboutBtn.classList.remove("active");
    portfolioBtn.classList.remove("active");
    heroSectionBtn.classList.remove("active");
    testimonialsBtn.classList.remove("active");
    contactBtn.classList.remove("active");
  } else if (
    window.scrollY >= testimonials.offsetTop &&
    window.scrollY < contact.offsetTop
  ) {
    testimonialsBtn.classList.add("active");
    aboutBtn.classList.remove("active");
    portfolioBtn.classList.remove("active");
    experienceBtn.classList.remove("active");
    heroSectionBtn.classList.remove("active");
    contactBtn.classList.remove("active");
  } else if (window.scrollY >= contact.offsetTop) {
    contactBtn.classList.add("active");
    aboutBtn.classList.remove("active");
    portfolioBtn.classList.remove("active");
    experienceBtn.classList.remove("active");
    testimonialsBtn.classList.remove("active");
    heroSectionBtn.classList.remove("active");
  }
});

// window.addEventListener("click", function (e) {
//   var currentlink = e.target.closest(".nav-links a");

//   if (!currentlink) {
//     return;
//   }

//   for (var i = 0; i < link.length; i++) {
//     link[i].classList.remove("active");
//   }

//   currentlink.classList.add("active");
// });

// console.log(link);

// window.addEventListener("scroll", function (e) {

//   for (var i = 0; i < section.length; i++) {

//     // link[i].classList.remove("active");

//     if ((section[i].offsetTop + section[i].offsetHeight == window.scrollY)) {

//       link[i].classList.add("active");

//       // section[i] = link

//     }

//   }

//   // link[i].classList.add("active");

// });

var html = document.querySelector("html");

var modeBtn = document.getElementById("theme-toggle-button");

// var lightMode = html.querySelector(".nav-links button .fa-sun")

// var darkMode = html.querySelector(".nav-links button .fa-moon")

function modeIsLight() {
  html.classList.remove("dark");
  localStorage.setItem("theme", "light");
}

function modeIsDark() {
  html.classList.add("dark");
  localStorage.setItem("theme", "dark");
}

modeBtn.addEventListener("click", function (e) {
  // var modeClick = e.target.closest(".nav-links button");

  // var light = e.target.closest(".nav-links button .fa-sun");
  // var dark = e.target.closest(".nav-links button .fa-moon");

  // var darkMode = !html.classList.remove("dark")

  if (html.classList.contains("dark")) {
    modeIsLight();
  } else {
    modeIsDark();
  }

  // html.classList.toggle("dark")

  // else if (!html.classList.contains("dark"))
  //     {
  //     html.classList.add("dark");
  //   }

  // console.log(modeClick);

  // switch (lightMode || darkMode) {
  //   case lightMode : html.classList.remove("dark")
  //   break;
  //   case darkMode : html.classList.add("dark")
  //   break;
  // }

  // console.log(lightMode);
});

if (localStorage.getItem("theme") === "dark") {
  modeIsDark();
} else {
  modeIsLight();
}

// var allCards = document.querySelector("data-category")
// var portfolioTabs = Array.from(document.querySelectorAll("#portfolio-filters button"));

// var portfolio = document.getElementById("#portfolio");
// var portfolioTabs = Array.from(document.querySelectorAll("#portfolio-filters button"));
// var cards = document.querySelectorAll(".portfolio-item");

// console.log(cards);

var tabs = Array.from(document.querySelectorAll("#portfolio-filters button"));
var cards = document.querySelectorAll("#portfolio-grid .portfolio-item");

// var tab = document.querySelector("#portfolio-filters button")
// var card = document.querySelector("#portfolio-grid .portfolio-item")

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function (e) {
    var currentTab = e.target.getAttribute("data-filter");

    for (var x = 0; x < cards.length; x++) {
      var currentCards = cards[x].getAttribute("data-category");

      if (currentTab == currentCards) {
        cards[x].classList.remove("hidden");
      } else if (e.target.getAttribute("data-filter") === "all") {
        cards[x].classList.remove("hidden");
      } else {
        cards[x].classList.add("hidden");
      }
    }
  });
}

var next = document.getElementById("next-testimonial");
var prev = document.getElementById("prev-testimonial");
var testimonials = document.querySelector("#testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var indicators = document.querySelectorAll("#testimonials .carousel-indicator");

// console.log(indicators);

// console.log(card);

// var firstIndex = testimonials[0];
// var lastIndex = testimonials.length;

// console.log(currentIndex);

var currentIndex = 0;
var visibleCards = 3;
var maxIndex = cards.length - visibleCards;
var cardWidth = cards[0].offsetWidth;

var currentindicator = 0;

function nextArrow() {
  // console.log(cards.length);
  // console.log(indicators.length);

  if (currentIndex < cards.length - 1) {
    currentIndex++;
  }

  if (currentIndex > maxIndex) {
    currentIndex = 0;
  }

  testimonials.style = `transform: translateX(${currentIndex * cardWidth}px)`;
}

function prevArrow() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = maxIndex;
  }

  testimonials.style = `transform: translateX(${currentIndex * cardWidth}px)`;
}

next.addEventListener("click", function (e) {
  // for (var i = 0; i < testimonials.length; i++) {
  // var cardsWidth = testimonials[i].offsetWidth

  nextArrow();
  updateIndicators();
  // console.log(testimonials);
  // }
});

prev.addEventListener("click", function (e) {
  prevArrow();
  updateIndicators();
  // console.log(currentIndex);
  // console.log(testimonials);
  // console.log(cards.length);
});

for (var i = 0; i < indicators.length; i++) {
  indicators[i].classList.remove("bg-accent", "bg-slate-400");
  indicators[i].classList.add("dark:bg-slate-600");

  indicators[0].classList.add("bg-accent");
  indicators[0].classList.remove("dark:bg-slate-600");
  indicators[0].classList.add("active", "bg-accent", "scale-125");

  indicators[i].addEventListener("click", function (e) {
    var dataIndex = e.target.getAttribute("data-index");

    for (var x = 0; x < cards.length; x++) {
      cards[x].setAttribute("card-index", x);

      var cardIndex = cards[x].getAttribute("card-index");

      if (Number(dataIndex) == Number(cardIndex)) {
        currentIndex = Number(dataIndex);
        e.target.classList.add("bg-accent");
        e.target.classList.remove("dark:bg-slate-600");
        e.target.classList.add("active", "bg-accent", "scale-125");
      }

      for (var j = 0; j < indicators.length; j++) {
        indicators[j].classList.remove("active", "bg-accent", "scale-125");
        indicators[j].classList.add("dark:bg-slate-600");
      }
    }

    e.target.classList.add("active", "bg-accent", "scale-125");
    e.target.classList.remove("dark:bg-slate-600");

    testimonials.style = `transform: translateX(${currentIndex * cardWidth}px)`;

    // console.log(cards[x]);
  });
}

function updateIndicators() {
  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("active", "bg-accent", "scale-125");
    indicators[i].classList.add("dark:bg-slate-600");
  }

  indicators[currentIndex].classList.add("active", "bg-accent", "scale-125");
  indicators[currentIndex].classList.remove("dark:bg-slate-600");
}

if (localStorage.getItem("fontOptions") != null) {
  fontOptions = JSON.parse(localStorage.getItem("fontOptions"));
}

var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var fontOptions = Array.from(document.querySelectorAll("[data-font]"));

var alexandria = document.querySelector("[data-font='alexandria']");
var tajawal = document.querySelector("[data-font='tajawal']");
var cairo = document.querySelector("[data-font='cairo']");
var themeColors = document.getElementById("theme-colors-grid");
var body = document.body;
var resetSettings = document.getElementById("reset-settings");

// settingsToggle.classList.style = 'right: 0px'

settingsToggle.addEventListener("click", function (e) {
  settingsToggle.style.right = "20rem";
  settingsSidebar.classList.remove("translate-x-full");
});

function closeSideBar() {
  settingsToggle.style.right = "0rem";
  settingsSidebar.classList.add("translate-x-full");
}

closeSettings.addEventListener("click", function () {
  closeSideBar();
});

document.addEventListener("click", function (e) {
  if (
    !settingsToggle.contains(e.target) &&
    !settingsSidebar.contains(e.target)
  ) {
    settingsToggle.style.right = "0rem";
    settingsSidebar.classList.add("translate-x-full");
  }
});

// function firstFont() {
//   body.classList.remove("font-tajawal", "font-cairo");
//   body.classList.add("font-alexandria");
// }

// function secondFont() {
//   body.classList.remove("font-alexandria", "font-cairo");
//       body.classList.add("font-tajawal");
// }

// function thirdFont() {
//   body.classList.remove("font-alexandria", "font-tajawal");
//       body.classList.add("font-cairo");
// }

// alexandria.addEventListener("click" , function(e) {
// firstFont()
// })

// tajawal.addEventListener("click" , function(e) {
// secondFont()
// })

// cairo.addEventListener("click" , function(e) {
// thirdFont()
// })

// switch (e.target) {
//     case "alexandria":
//       body.classList.remove("font-tajawal", "font-cairo");
//       body.classList.add("font-alexandria");
//       break;
//     case "tajawal":
//       body.classList.remove("font-alexandria", "font-cairo");
//       body.classList.add("font-tajawal");
//       break;
//     case "cairo":
//       body.classList.remove("font-alexandria", "font-tajawal");
//       body.classList.add("font-cairo");
//       break;
//   }

var currentFont = 0;

for (var i = 0; i < fontOptions.length; i++) {
  // var alexandria = fontOptions[i].getAttribute("alexandria");
  // var tajawal = fontOptions[i].getAttribute("tajawal");
  // var cairo = fontOptions[i].getAttribute("cairo");

  fontOptions[i].addEventListener("click", function (e) {
    // switch (e.target) {
    //   case "alexandria":
    //     firstFont()
    //     break;
    //   case "tajawal":
    //     secondFont()
    //     break;
    //   case "cairo":
    //     thirdFont()
    //     break;
    // }

    if (e.target == alexandria) {
      body.classList.remove("font-tajawal", "font-cairo");
      body.classList.add("font-alexandria");
      alexandria.classList.remove("border-slate-200", "dark:border-slate-700");
      alexandria.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      tajawal.classList.add("border-slate-200", "dark:border-slate-700");
      tajawal.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      cairo.classList.add("border-slate-200", "dark:border-slate-700");
      cairo.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      alexandria.getAttribute("aria-checked");
      alexandria.setAttribute("aria-checked", true);
      tajawal.getAttribute("aria-checked");
      tajawal.setAttribute("aria-checked", false);
      cairo.getAttribute("aria-checked");
      cairo.setAttribute("aria-checked", false);

      localStorage.setItem("font", "alexandria");
    } else if (e.target == tajawal) {
      body.classList.remove("font-alexandria", "font-cairo");
      body.classList.add("font-tajawal");
      tajawal.classList.remove("border-slate-200", "dark:border-slate-700");
      tajawal.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      alexandria.classList.add("border-slate-200", "dark:border-slate-700");
      alexandria.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      cairo.classList.add("border-slate-200", "dark:border-slate-700");
      cairo.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      tajawal.getAttribute("aria-checked");
      tajawal.setAttribute("aria-checked", true);
      alexandria.getAttribute("aria-checked");
      alexandria.setAttribute("aria-checked", false);
      cairo.getAttribute("aria-checked");
      cairo.setAttribute("aria-checked", false);

      localStorage.setItem("font", "tajawal");
    } else if (e.target == cairo) {
      body.classList.remove("font-alexandria", "font-tajawal");
      body.classList.add("font-cairo");
      cairo.classList.remove("border-slate-200", "dark:border-slate-700");
      cairo.classList.add(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      alexandria.classList.add("border-slate-200", "dark:border-slate-700");
      alexandria.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      tajawal.classList.add("border-slate-200", "dark:border-slate-700");
      tajawal.classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      cairo.getAttribute("aria-checked");
      cairo.setAttribute("aria-checked", true);
      alexandria.getAttribute("aria-checked");
      alexandria.setAttribute("aria-checked", false);
      tajawal.getAttribute("aria-checked");
      tajawal.setAttribute("aria-checked", false);

      localStorage.setItem("font", "cairo");
    }
  });
}

if (localStorage.getItem("font") === "alexandria") {
  body.classList.remove("font-tajawal", "font-cairo");
  body.classList.add("font-alexandria");
  alexandria.classList.remove("border-slate-200", "dark:border-slate-700");
  alexandria.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  tajawal.classList.add("border-slate-200", "dark:border-slate-700");
  tajawal.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  cairo.classList.add("border-slate-200", "dark:border-slate-700");
  cairo.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  alexandria.getAttribute("aria-checked");
  alexandria.setAttribute("aria-checked", true);
  tajawal.getAttribute("aria-checked");
  tajawal.setAttribute("aria-checked", false);
  cairo.getAttribute("aria-checked");
  cairo.setAttribute("aria-checked", false);
} else if (localStorage.getItem("font") === "tajawal") {
  body.classList.remove("font-alexandria", "font-cairo");
  body.classList.add("font-tajawal");
  tajawal.classList.remove("border-slate-200", "dark:border-slate-700");
  tajawal.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  alexandria.classList.add("border-slate-200", "dark:border-slate-700");
  alexandria.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  cairo.classList.add("border-slate-200", "dark:border-slate-700");
  cairo.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  tajawal.getAttribute("aria-checked");
  tajawal.setAttribute("aria-checked", true);
  alexandria.getAttribute("aria-checked");
  alexandria.setAttribute("aria-checked", false);
  cairo.getAttribute("aria-checked");
  cairo.setAttribute("aria-checked", false);
} else if (localStorage.getItem("font") === "cairo") {
  body.classList.remove("font-alexandria", "font-tajawal");
  body.classList.add("font-cairo");
  cairo.classList.remove("border-slate-200", "dark:border-slate-700");
  cairo.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  alexandria.classList.add("border-slate-200", "dark:border-slate-700");
  alexandria.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  tajawal.classList.add("border-slate-200", "dark:border-slate-700");
  tajawal.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  cairo.getAttribute("aria-checked");
  cairo.setAttribute("aria-checked", true);
  alexandria.getAttribute("aria-checked");
  alexandria.setAttribute("aria-checked", false);
  tajawal.getAttribute("aria-checked");
  tajawal.setAttribute("aria-checked", false);
}

resetSettings.addEventListener("click", function () {
  resetFont();
  closeSideBar();
  resetColor();
});

function resetFont() {
  body.classList.remove("font-alexandria", "font-cairo");
  body.classList.add("font-tajawal");
  tajawal.classList.remove("border-slate-200", "dark:border-slate-700");
  tajawal.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  alexandria.classList.add("border-slate-200", "dark:border-slate-700");
  alexandria.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  cairo.classList.add("border-slate-200", "dark:border-slate-700");
  cairo.classList.remove(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  tajawal.getAttribute("aria-checked");
  tajawal.setAttribute("aria-checked", true);
  alexandria.getAttribute("aria-checked");
  alexandria.setAttribute("aria-checked", false);
  cairo.getAttribute("aria-checked");
  cairo.setAttribute("aria-checked", false);
}

colorOne = document.createElement("button");
colorTwo = document.createElement("button");
colorThree = document.createElement("button");
colorFour = document.createElement("button");
colorFive = document.createElement("button");
colorSix = document.createElement("button");

console.log(colorOne);

themeColors.classList.add("gap-5");

var colors = [colorOne, colorTwo, colorThree, colorFour, colorFive, colorSix];

var rings = [
  "ring-one",
  "ring-two",
  "ring-three",
  "ring-four",
  "ring-five",
  "ring-six",
];

// var colors = [colorOne = [], colorTwo = [], colorThree = [], colorFour = [], colorFive = [], colorSix = [],];

var gradient = [
  "linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246))",
  "linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22))",
  "linear-gradient(135deg, rgb(16, 185, 129), rgb(5, 150, 105))",
  "linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212))",
  "linear-gradient(135deg, rgb(239, 68, 68), rgb(244, 63, 94))",
  "linear-gradient(135deg, rgb(245, 158, 11), rgb(234, 88, 12))",
];

for (var i = 0; i < colors.length; i++) {
  themeColors.appendChild(colors[i]);

  colors[i].classList.add(
    "w-12",
    "h-12",
    "rounded-full",
    "cursor-pointer",
    "transition-transform",
    "hover:scale-110",
    "border-2",
    "border-slate-200",
    "dark:border-slate-700",
    // "ring-one",
    // "ring-two",
    // "ring-three",
    // "ring-four",
    // "ring-five",
    // "ring-six",
    "shadow-sm",
  );

  colors[i].style.background = gradient[i];

  colors[i].addEventListener("click", function (e) {
    for (var x = 0; x < colors.length; x++) {
      colors[x].classList.remove(
        "ring-one",
        "ring-two",
        "ring-three",
        "ring-four",
        "ring-five",
        "ring-six",
      );
    }

    if (e.target === colorOne) {

      
      
      e.target.classList.add("ring-one");

      body.style.setProperty("--color-primary", "#6366f1");
      body.style.setProperty("--color-secondary", "#8b5cf6");
      body.style.setProperty("--color-accent", "#a855f7");

      localStorage.setItem("color", "Purple Blue");
    } else if (e.target === colorTwo) {

      
      e.target.classList.add("ring-two");

      body.style.setProperty("--color-primary", "#ec4899");
      body.style.setProperty("--color-secondary", "#f97316");
      body.style.setProperty("--color-accent", "#fb923c");

      localStorage.setItem("color", "Pink Orange");
    } else if (e.target === colorThree) {

      console.log("ring-one");
      e.target.classList.add("ring-three");

      body.style.setProperty("--color-primary", "#10b981");
      body.style.setProperty("--color-secondary", "#059669");
      body.style.setProperty("--color-accent", "#34d399");

      localStorage.setItem("color", "Green Emerald");
    } else if (e.target === colorFour) {
      e.target.classList.add("ring-four");

      body.style.setProperty("--color-primary", "#3b82f6");
      body.style.setProperty("--color-secondary", "#06b6d4");
      body.style.setProperty("--color-accent", "#22d3ee");

      localStorage.setItem("color", "Blue Cyan");
    } else if (e.target === colorFive) {
      e.target.classList.add("ring-five");

      body.style.setProperty("--color-primary", "#ef4444");
      body.style.setProperty("--color-secondary", "#f43f5e");
      body.style.setProperty("--color-accent", "#fb7185");

      localStorage.setItem("color", "Red Rose");
    } else if (e.target === colorSix) {
      e.target.classList.add("ring-six");

      body.style.setProperty("--color-primary", "#f59e0b");
      body.style.setProperty("--color-secondary", "#ea580c");
      body.style.setProperty("--color-accent", "#fbbf24");

      localStorage.setItem("color", "Amber Orange");
    }
  });
}

if (localStorage.getItem("color") === "Purple Blue") {
  body.style.setProperty("--color-primary", "#6366f1");
  body.style.setProperty("--color-secondary", "#8b5cf6");
  body.style.setProperty("--color-accent", "#a855f7");
} else if (localStorage.getItem("color") === "Pink Orange") {
  body.style.setProperty("--color-primary", "#ec4899");
  body.style.setProperty("--color-secondary", "#f97316");
  body.style.setProperty("--color-accent", "#fb923c");
} else if (localStorage.getItem("color") === "Green Emerald") {
  body.style.setProperty("--color-primary", "#10b981");
  body.style.setProperty("--color-secondary", "#059669");
  body.style.setProperty("--color-accent", "#34d399");
} else if (localStorage.getItem("color") === "Blue Cyan") {
  body.style.setProperty("--color-primary", "#3b82f6");
  body.style.setProperty("--color-secondary", "#06b6d4");
  body.style.setProperty("--color-accent", "#22d3ee");
} else if (localStorage.getItem("color") === "Red Rose") {
  body.style.setProperty("--color-primary", "#ef4444");
  body.style.setProperty("--color-secondary", "#f43f5e");
  body.style.setProperty("--color-accent", "#fb7185");
} else if (localStorage.getItem("color") === "Amber Orange") {
  body.style.setProperty("--color-primary", "#f59e0b");
  body.style.setProperty("--color-secondary", "#ea580c");
  body.style.setProperty("--color-accent", "#fbbf24");
}

function resetColor() {
  body.style.setProperty("--color-primary", "#6366f1");
  body.style.setProperty("--color-secondary", "#8b5cf6");
  body.style.setProperty("--color-accent", "#a855f7");
}

var scrollToTop = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function (e) {
  if (window.scrollY > 300) {
    scrollToTop.classList.remove("opacity-0", "invisible");
    scrollToTop.classList.add("opacity-100", "visible");
  }
  if (window.scrollY < 300) {
    scrollToTop.classList.remove("opacity-100", "visible");
    scrollToTop.classList.add("opacity-0", "invisible");
  }
});

scrollToTop.addEventListener("click", function (e) {
  heroSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});
