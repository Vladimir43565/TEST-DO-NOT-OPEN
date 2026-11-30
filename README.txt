SAMSUNG HOME SCREEN CLONE

Run:
1. Extract this folder.
2. Open index.html in Chrome or Edge.

Add your own app icons:
- Put PNG or WebP icons in the assets folder.
- In index.html, replace each <span class="app-icon ...">...</span> with:
  <img class="app-icon-img" src="assets/your-icon.png" alt="">
- Add this CSS if needed:
  .app-icon-img { width: clamp(60px,14.4vw,120px); height: clamp(60px,14.4vw,120px);
                  object-fit: contain; border-radius: 28%; }

This is a responsive HTML/CSS/JS prototype based on the screenshot. The app launch animation
zooms the selected app into a full-screen view; Home/Back closes it with a reverse transition.
The app screens are starter mock screens, ready for you to replace with real app functionality.
For the closest match, test in a browser at a portrait phone ratio around 832 x 1808.
