# 🌍 ExploreWorld – My Travel Project

**Let’s take a tour of Pretoria… and the rest of the world!** 😊

A simple, elegant travel guide website that helps you discover top places, hotels, and transport tips for countries around the world.

**Live site:** [https://maymoiz.github.io/My-Travel-Project/](https://maymoiz.github.io/My-Travel-Project/)

---

## Features

- **Hand-picked guides** for:
  - South Africa
  - Zimbabwe
  - Kenya
  - Egypt
  - Morocco
  - France
  - Japan
  - United Arab Emirates

- Browse **all countries** in the world (powered by Rest Countries API)
- Search for any country or specific place
- View top tourist attractions with descriptions
- Suggested hotels + links to Google Maps
- Getting-around / transport tips
- Place detail pages with Wikipedia summaries + nearby attractions
- “Surprise me” random country button
- Responsive design
- Contact form

-----------------------------------------------------------------------------------------------------------------------------

## Tech Stack
-------------------------------------------------------------------------------------------------------------------------------
- Pure HTML, CSS & Vanilla JavaScript
- No frameworks or build tools required
- External APIs used:
  - [Rest Countries](https://restcountries.com/)
  - Wikipedia API
  - Google Maps links

----------------------------------------------------------------------------------------------------------------------------------

## Project Structure
My-Travel-Project/
-----------------------------------------------------------------------------------------------------------------------------------

├── index.html          # Home / Countries page

├── Country.html        # Individual country guide

├── Place.html          # Place / landmark detail page

├── Contact.html        # Contact form

├── Data.js             # All country data, top places, hotels, transport tips

├── Site.js             # Main application logic

├── Style.css           # Styling
└── images/             # (Optional) Your own photos

----------------------------------------------------------------------------------------------------------------------------------------------

## How to Run Locally
-----------------------------------------------------------------------------------------------------------------------------------------------
1. Clone the repository:
   ```bash
   git clone https://github.com/Maymoiz/My-Travel-Project.git

Open index.html in your browser
(or use a simple local server if you prefer)
That’s it — no installation needed!Adding Your Own PhotosYou can personalize the site by adding your own images:
Put image files inside the images/ folder
Update the MY and SITE objects in Data.js
Example:

const MY = {
  "Kenya": "images/kenya.jpg",
  "Nairobi": "images/nairobi.jpg"
};

const SITE = {
  hero: "images/hero.jpg",
  gallery: [
    ["images/beach.jpg", "Beach in Durban"],
    ["images/table-mountain.jpg", "Table Mountain"]
  ]
};
-------------------------------------------------------------------------------------------------------------------------------------------------
Credits
----------------------------------------------------------------------------------------------------------------------------------------------------
Built as a school project
Country data and summaries powered by Wikipedia & Wikimedia Commons
Maps by Google Maps
Flags and country info from Rest Countries API
-----------------------------------------------------------------------------------------------------------------------------------------------------
Author
Maymoiz
---------------------------------------------------------------------------------------------------------------------------------------------------------
Feel free to fork, improve, or add more countries!


### How to add it to your repo

1. Go to your repository → **Add file** → **Create new file**
2. Name it exactly `README.md`
3. Paste the content above
4. Commit



