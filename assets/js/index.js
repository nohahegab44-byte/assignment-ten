
//============== dark & light mode ================//
let themeToggleBtn = document.getElementById("theme-toggle-button")

 themeToggleBtn.addEventListener("click",function(){
   document.documentElement.classList.toggle("dark")
 });

 //=============== sidebar ==================//

let settingToggle = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettings = document.getElementById("close-settings");

// open & close sidebar
settingToggle.addEventListener("click", function() {

  let isOpen = !settingsSidebar.classList.contains("translate-x-full");

  if (isOpen) { //if open we will closed
    // close
    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.setAttribute("aria-hidden", "true");
    settingToggle.setAttribute("aria-expanded", "false");
    settingToggle.style.transform = "translateY(-50%) translateX(0)";
  } else {
    // open
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");
    settingsSidebar.setAttribute("aria-hidden", "false");
    settingToggle.setAttribute("aria-expanded", "true");
     settingToggle.style.transform = "translateY(-50%) translateX(-20rem)"; // 20rem = عرض الـ Sidebar
  }
});

// x close
closeSettings.addEventListener("click", function() {
  settingsSidebar.classList.remove("translate-x-0");
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingToggle.setAttribute("aria-expanded", "false");
  settingToggle.style.transform = "translateY(-50%) translateX(0)";
});


//============= colors ============//

//array for colors
let themecolors = [
  { color: "#7d5ff4" },
  { color: "#f05867" },
  { color: "#0cab78" },
  { color: "#209ce5" },
  { color: "#f24154" },
  { color: "#ef790c" },
];

const grid = document.getElementById("theme-colors-grid");

themecolors.forEach((theme) => {
  const btn = document.createElement("button");

  btn.style.cssText = `
    width: 45px;
    height: 45px;
    border-radius: 50%;
    cursor: pointer;
    transition: transform 0.2s, border 0.2s;
    background-color: ${theme.color};
    border :2px solid #3f4c6b;
  `;

 btn.addEventListener("click", function() {
    grid.querySelectorAll("button").forEach(b => b.style.border = "none");//ramove border from all colors
    btn.style.border = `3px solid #3f4c6b`;//add border when click
    
    //change colors
    document.documentElement.style.setProperty('--color-secondary', `${theme.color}`); // new color
    document.documentElement.style.setProperty('--color-primary', `${theme.color}`); // new color
    document.documentElement.style.setProperty('--color-accent', `${theme.color}`); // new color
  });

  grid.appendChild(btn);
});


//==================== reset button ========================
let resetSettings = document.getElementById("reset-settings")

resetSettings.addEventListener("click",function(){
    //main colors
    document.documentElement.style.setProperty('--color-secondary', `#8b5cf6`); // main color
    document.documentElement.style.setProperty('--color-primary', `#6366f1`); // main color
    document.documentElement.style.setProperty('--color-accent', `#a855f7`); // main color
    
    body.classList.add( "font-tajawal");
    body.classList.remove("font-alexandria", "font-cairo");

})

//====================== text ============================//

const fontOptions = document.querySelectorAll(".font-option");
const body = document.body;
//object
let fonts = {
  alexandria: "font-alexandria",
  tajawal: "font-tajawal",
  cairo: "font-cairo",
};

fontOptions.forEach((btn) => {
  btn.addEventListener("click",function()  {
    let font = btn.dataset.font;

 
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");

  
    body.classList.add(fonts[font]);

    
    fontOptions.forEach((b) => {
      let isActive = b === btn;

      b.classList.toggle("active", isActive);
      b.classList.toggle("border-primary", isActive);
      b.setAttribute("aria-checked", isActive ? "true" : "false");
    });
  });
});

// =================================================
document.addEventListener("DOMContentLoaded", function(){
  const filters = document.querySelectorAll(".portfolio-filter");
  const items = document.querySelectorAll(".portfolio-item");

  filters.forEach((btn) => {
    btn.addEventListener("click", function()  {
      const filter = btn.dataset.filter;

      //  update Active Tab
      filters.forEach(f => {
        const isActive = f === btn;
        f.classList.toggle("active", isActive);
        f.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      //  filter projects
      items.forEach(item => {
        if (filter === "all" || item.dataset.category === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });
});





