# Megur Eye Care Centre – Website

## Project Structure
```
Megur_EyeCare/
├── index.html          — Homepage
├── about.html          — About Us page
├── contact.html        — Contact page  
├── services.html       — Services listing page
├── doctors.html        — Doctors listing page
├── appointment.html    — Book Appointment page
├── content.js          — ⭐ SINGLE SOURCE OF TRUTH (all text, data, links)
├── app.js              — Main application logic
├── style.css           — Custom CSS styles
├── images/             — All images go here (see below)
│   ├── logo.png        — Site logo (Megurelogo3.png)
│   ├── favicon.png     — Favicon
│   ├── banner.jpg      — Inner page banner background
│   ├── eyegif.gif      — Preloader animation
│   ├── nabh-logo.png   — NABH logo
│   ├── about1.png      — About section image
│   ├── signature.png   — Doctor signature image
│   ├── slider1.png     — Hero slider image 1
│   ├── slider2.png     — Hero slider image 2
│   ├── slider3.png     — Hero slider image 3
│   ├── slider4.png     — Hero slider image 4
│   ├── doctors/        — Doctor profile photos
│   │   ├── dr-umesh.png
│   │   ├── dr-deepak.png
│   │   ├── dr-bharathi.png
│   │   ├── dr-sangeetha.png
│   │   ├── dr-basavashree.png
│   │   └── dr-veerbhadrappa.png
│   ├── services/       — Service section images
│   │   ├── comprehensive-eye-care.png
│   │   ├── cataract-surgery.png
│   │   ├── glaucoma-services.png
│   │   ├── retina-eye-care.png
│   │   ├── uvea.png
│   │   ├── diabetic-eye-care.png
│   │   ├── contact-lens.png
│   │   ├── pharmacy.png
│   │   └── dry-eyes-treatment.png
│   ├── insurance/      — Insurance company logos
│   └── icons/          — Service tab icons (eye-p.png, stethoscope.png, etc.)
```

## How to Add Images

1. Create the `images/` folder inside `Megur_EyeCare/`
2. Place images in the corresponding subfolders as listed above
3. All image paths are referenced in `content.js` and can be updated there

## Image Sources from Original Site
- Logo: https://megureyecare.in/wp-content/uploads/2022/03/Megurelogo3.png
- About: https://megureyecare.in/wp-content/uploads/2022/03/about1-1.png
- Signature: https://megureyecare.in/wp-content/uploads/2022/03/signature1.png
- NABH: https://megureyecare.in/wp-content/uploads/2022/03/nabh-logo-E59469F2F9-seeklogo.com_.png
- Sliders: https://megureyecare.in/wp-content/uploads/2022/03/Slider[1-4].png
- Banner: https://megureyecare.in/wp-content/uploads/2022/03/banner.jpg

## Customization
All text, links, phone numbers, doctor names, and other content can be edited in `content.js`.
No other files need to be changed for content updates.

## Tech Stack
- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Font Awesome 6 (via CDN)
- Google Fonts: Rajdhani + Roboto
