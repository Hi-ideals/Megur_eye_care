/**
 * content.js — Single Source of Truth for Megur Eye Care Centre
 * All text, links, images, and data for the entire website.
 */
const SITE = {
  name: "Megur Eye Care Centre",
  tagline: "Vision For All",
  subTagline: "Your Good Vision is Our Mission",
  logo: "images/Home/Megurelogo3.png",          // Place Megurelogo3.png here
  favicon: "images/favicon.png",

  // ── TOP BAR CONTACT ──────────────────────────────────────────
  topbar: {
    phone: { label: "any question:", value: "<a href='tel:8884484200' class='mobile-only-link'>8884484200</a>, <a href='tel:9483442703' class='mobile-only-link'>9483442703</a>" },
    address: { label: "Address", value: "Bidar - Basvakalyan - Zahirabad" },
    hours: { label: "Mon - Fri:", value: "10.00am - 08.00pm" },
    appointmentBtn: { text: "Appointment", href: "appointment.html" }
  },

  // ── NAVIGATION ───────────────────────────────────────────────
  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Doctors", href: "doctors.html" },
    {
      label: "Education", href: "#",
      children: [
        {
          label: "Fellowship program", href: "#",
          children: [
            { label: "Short Term Phaco Fellowship Programmes", href: "short-term-phaco-fellowship-programmes.html" },
            { label: "Long Term Cataract Surgery Fellowship Programmes", href: "long-term-fellowship-programmes.html" },
            { label: "Comprehensive Ophthalmology", href: "comprehensive-ophthalmology.html" }
          ]
        },
        {
          label: "International Applicants", href: "#",
          children: [
            { label: "Short Term Phaco Fellowship", href: "short-term-phaco-fellowship.html" }
          ]
        },
        { label: "Publications", href: "publications.html" }
      ]
    },
    { label: "Facilities", href: "facilities.html" },
    { label: "FAQ", href: "faq.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Contact", href: "contact.html" }
  ],

  // ── HERO SLIDER ──────────────────────────────────────────────
  slider: [
    {
      bg: "images/Home/Slider1.png",
      title: "Megur Eye Care Centre<br>Vision For All",
      subtitle: "Your Good Vision is Our Mission",
      nabh: "images/Home/nabh-logo-E59469F2F9-seeklogo.com_.png"
    },
    {
      bg: "images/Home/Slider2.png",
      title: "Megur Eye Care Centre<br>Vision For All",
      subtitle: "Your Good Vision is Our Mission",
      nabh: "images/Home/nabh-logo-E59469F2F9-seeklogo.com_.png"
    },
    {
      bg: "images/Home/Slider3.png",
      title: "Megur Eye Care Centre<br>Vision For All",
      subtitle: "Your Good Vision is Our Mission",
      nabh: "images/Home/nabh-logo-E59469F2F9-seeklogo.com_.png"
    },
    {
      bg: "images/Home/Slider4.png",
      title: "Megur Eye Care Centre<br>Vision For All",
      subtitle: "Your Good Vision is Our Mission",
      nabh: "images/Home/nabh-logo-E59469F2F9-seeklogo.com_.png"
    }
  ],

  // ── ONLINE APPOINTMENT FORM (top bar) ────────────────────────
  appointmentForm: {
    title: "Online Appointment",
    services: [
      "Select Service", "Comprehensive Eye Care", "Cataract Lens Surgery Servies",
      "Glaucoma Services", "Retina Eye Care Services", "Uvea Care",
      "Diabetic Eye Care", "Contact Lens", "Pharmacy", "Dry Eyes Treatment"
    ],
    doctors: [
      "Select doctor", "Dr. Umesh Megur", "Dr. Deepak Megur",
      "Dr. Bharati Megur", "Dr P. Sangeetha", "Dr Basavashree Chimkode"
    ],
    times: ["Choose time by Day", "Any Time", "Morning", "After Noon", "Evening"],
    btnText: "Make an Appointment"
  },

  // ── OPENING HOURS WIDGET ─────────────────────────────────────
  openingHours: {
    title: "Opening Hours",
    subtitle: "We Are For You",
    hours: [
      { days: "Mon- Sat :", time: "10:00am - 03:00pm" },
      { days: "Mon- Sat :", time: "04:00pm - 08:00pm" },
      { days: "Sunday :", time: "10:00am - 01:00pm" }
    ]
  },

  // ── ABOUT / WELCOME SECTION ──────────────────────────────────
  about: {
    img: "images/Home/umesh-home.png",
    signature: "images/Home/signature_umesh-300x89.png",
    title: "Welcome To <span>Megur Eye Care</span> <br>Centre Hospital",
    subtitle: "Megur Eye Care Centre has come in to existence in 1980 with intention of providing quality eye care to patients in backward district of Bidar in Karnataka State.",
    body: "Dr Umesh Megur, chief of the hospital, who was in Government job resigned and started this set up. The Hospital made a humble beginning in a rented building consultation and surgical services with just 3 beds.\n\nIt was time of refraction with listers bulb and Intra Capsular Cataract Extraction. In 1992, the hospital was shifted to it's own small building of 800 Sft Consultation area and 10 beds. The services offered were kept up to date and IOL surgery was started in 1990."
  },

  // ── SERVICES / DEPARTMENTS ───────────────────────────────────
  services: {
    sectionTitle: "SERVICES",
    sectionSubtitle: "OUR EYE SERVICES",
    items: [
      {
        name: "Comprehensive Eye Care",
        img: "images/Services/Comprehensive-Eye-Care.png",
        icon: "images/Home/eye-p.png",
        href: "departments/comprehensive-eye-care.html",
        doctors: 4,
        description: "Periodic eye and vision examinations are an important part of preventive health care. Many eye and vision problems have no obvious signs or symptoms, so you might not know a problem exists. Early diagnosis and treatment of eye and vision…"
      },
      {
        name: "Cataract Lens Surgery Servies",
        img: "images/Services/Cataract-Surgery (1).png",
        icon: "images/Home/eye-p.png",
        href: "departments/cataract-lens-surgery.html",
        doctors: 2,
        description: "In cataract surgery, the lens inside your eye that has become cloudy is removed and replaced with an artificial lens (called an intraocular lens, or IOL) to restore clear vision. The procedure typically is performed on an outpatient basis and does…"
      },
      {
        name: "Glaucoma Services",
        img: "images/Services/GLAUCOMA-SERVICES.png",
        icon: "images/Home/stethoscope1.png",
        href: "departments/glaucoma-services.html",
        doctors: 2,
        description: "Glaucoma is a group of eye diseases that can lead to blindness by damaging the optic nerve. The eye continuously produces a fluid, called the aqueous, that must drain from the eye to maintain healthy eye pressure. You can learn…"
      },
      {
        name: "Retina Eye Care Services",
        img: "images/Services/Retina-Eye-Care-Services.png",
        icon: "images/Home/stethoscope1.png",
        href: "departments/retina-eye-care.html",
        doctors: 2,
        description: "A contact lens, or simply contact, is a thin lens placed directly on the surface of the eye. Contact lenses are considered medical devices and can be worn to correct vision, or for cosmetic or therapeutic reasons. In 2004, it was estimated that 125 million people worldwide use contact…"
      },
      {
        name: "Uvea",
        img: "images/Services/Uava.png",
        icon: "images/Home/eye-p.png",
        href: "departments/uvea.html",
        doctors: 2,
        description: "The uvea is the vascular middle layer of the eye. It is traditionally divided into three areas, from front to back, the: The prime functions of the uveal tract as a unit are: Nutrition and gas exchange: uveal vessels directly…"
      },
      {
        name: "Diabetic Eye Care",
        img: "images/Services/DIABETIC-EYE-CARE.png",
        icon: "images/Home/stethoscope1.png",
        href: "departments/diabetic-eye-care.html",
        doctors: 2,
        description: "Diabetic retinopathy often has no early warning signs. Even macular edema, which can cause rapid vision loss, may not have any warning signs for some time. In general, however, a person with macular edema is likely to have blurred vision, making…"
      },
      {
        name: "Contact Lens",
        img: "images/Services/Contact-Lens.png",
        icon: "images/Home/eye-p.png",
        href: "departments/contact-lens.html",
        doctors: 2,
        description: "A contact lens, or simply contact, is a thin lens placed directly on the surface of the eye. Contact lenses are considered medical devices and can be worn to correct vision, or for cosmetic or therapeutic reasons. In 2004, it was estimated that 125 million people worldwide use contact…"
      },
      {
        name: "Pharmacy",
        img: "images/Services/Pharmacy.png",
        icon: "images/Home/eye-p.png",
        href: "departments/pharmacy.html",
        doctors: 2,
        description: "This pharmacist sample job description can assist in your creating a job application that will attract job candidates who are qualified for the job. Feel free to revise this job description to meet your specific job duties and job requirements.…"
      },
      {
        name: "DRY EYES TREATMENT",
        img: "images/Services/DRY-EYES-TREATMENT.png",
        icon: "images/Home/eye-p.png",
        href: "departments/dry-eyes-treatment.html",
        doctors: 2,
        description: "Donec at semper turpis, et commodo quam. Duis eget ex eget mi aliquam lobortis sit amet vitae erat. Pellentesque in enim eleifend, ultricies massa id, sagittis massa. Sed nec mi in mi ultricies rutrum. Sed at mi neque. Pellentesque elementum,…"
      }
    ]
  },

  // ── WHY CHOOSE US ─────────────────────────────────────────────
  whyChoose: {
    tag: "WHY CHOOSE US",
    title: "We're Setting the New <br>Standards in Medical Sector",
    img: "images/about-why.png",
    features: [
      {
        icon: "fa-stethoscope",
        title: "Modern Technology",
        text: "Equipped with the cutting edge technology in Cataract Surgery and the best in diagnostic facilities in Glaucoma and Retina."
      },
      {
        icon: "fa-user-md",
        title: "Certified Doctors",
        text: "Assured Patient Satisfaction Provoke track record of decades of excellence in eye care services"
      },
      {
        icon: "fa-trophy",
        title: "Success Of Treatment",
        text: "Highly experienced and skill surgeons."
      }
    ],
    appointmentBox: {
      title: "Make An Appointment",
      services: [
        "Select Service", "Comprehensive Eye Care", "Cataract Lens Surgery Servies",
        "Glaucoma Services", "Retina Eye Care Services", "Uvea Care",
        "Diabetic Eye Care", "Contact Lens", "Pharmacy", "Dry Eyes Treatment"
      ],
      doctors: [
        "Select doctor", "Dr. Umesh Megur", "Dr. Deepak Megur",
        "Dr. Bharati Megur", "Dr P. Sangeetha", "Dr Basavashree Chimkode"
      ],
      times: ["Choose time by Day", "Any Time", "Morning", "After Noon", "Evening"],
      fields: ["Patient Name*", "Age*", "Phone *", "Place *", "E-mail"],
      btnText: "Make an Appointment"
    }
  },

  // ── DOCTORS ───────────────────────────────────────────────────
  doctors: {
    sectionSubtitle: "Meet our team",
    sectionTitle: "Specialist Doctors",
    items: [
      {
        name: "Dr. Umesh Megur",
        specialty: "General & Community Ophthalmology",
        img: "images/Home/umesh-services.png",
        href: "doctors/dr-umesh-megur.html",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
      },
      {
        name: "Dr. Deepak Megur",
        specialty: "Cataract & Glaucoma Services",
        img: "images/Home/Dr-Deepak-Pic-300x300-removebg-preview.png",
        href: "doctors/dr-deepak-megur.html",
        social: { facebook: "#", twitter: "#", youtube: "#", pinterest: "#" }
      },
      {
        name: "Dr. Bharathi Megur",
        specialty: "Cataract & Vitreo Retinal Services",
        img: "images/Home/Drbhaarthi-removebg-preview.png",
        href: "doctors/dr-bharathi-megur.html",
        social: { facebook: "#", twitter: "#", linkedin: "#" }
      },
      {
        name: "Dr. P Sangeetha",
        specialty: "Cornea Services",
        img: "images/Home/sangeeta.png",
        href: "doctors/dr-p-sangeetha.html",
        social: { pinterest: "#", instagram: "#", github: "#", stackoverflow: "#" }
      },
      {
        name: "Dr. Basavashree Chimkode",
        specialty: "Glaucoma Services",
        img: "images/Home/basavashree.png",
        href: "doctors/dr-basavashree-chimkode.html",
        social: { pinterest: "#", instagram: "#", github: "#", stackoverflow: "#" }
      },
      {
        name: "Dr. Veerbhadrappa Dhabale",
        specialty: "Cataract & Medical Retina",
        img: "images/Home/Dr.-Veerbhadrappa-Dhabale-230x230.png",
        href: "doctors/dr-veerbhadrappa-dhabale.html",
        social: { pinterest: "#", instagram: "#", github: "#", stackoverflow: "#" }
      }
    ]
  },

  // ── DOCTORS TIME TABLE ────────────────────────────────────────
  timetable: {
    title: "Doctors Time Table",
    subtitle: "Appointment Schdules",
    days: ["Time Table", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    rows: [
      {
        time: "10:00am",
        slots: {
          Monday: [
            { doctor: "Dr. Umesh Megur", img: "images/Home/umesh-home.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "1:00pm", href: "doctors/dr-umesh-megur.html" },
            { doctor: "Dr. Veerbhadrappa Dhabale", img: "images/Home/Dr.-Veerbhadrappa-Dhabale-230x230.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "2:00pm", href: "doctors/dr-veerbhadrappa-dhabale.html" },
            { doctor: "Dr. Basavashree Chimkode", img: "images/Home/basavashree.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-basavashree-chimkode.html" },
            { doctor: "Dr. P Sangeetha", img: "images/Home/sangeeta.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-p-sangeetha.html" }
          ],
          Tuesday: [
            { doctor: "Dr. Umesh Megur", img: "images/Home/umesh-home.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "1:00pm", href: "doctors/dr-umesh-megur.html" },
            { doctor: "Dr. Veerbhadrappa Dhabale", img: "images/Home/Dr.-Veerbhadrappa-Dhabale-230x230.png", dept: "Pharmacy", from: "10:00am", to: "2:00pm", href: "doctors/dr-veerbhadrappa-dhabale.html" },
            { doctor: "Dr. Basavashree Chimkode", img: "images/Home/basavashree.png", dept: "Pharmacy", from: "10:00am", to: "6:00pm", href: "doctors/dr-basavashree-chimkode.html" },
            { doctor: "Dr. P Sangeetha", img: "images/Home/sangeeta.png", dept: "Pharmacy", from: "10:00am", to: "6:00pm", href: "doctors/dr-p-sangeetha.html" }
          ],
          Wednesday: [
            { doctor: "Dr. Umesh Megur", img: "images/Home/umesh-home.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "1:00pm", href: "doctors/dr-umesh-megur.html" },
            { doctor: "Dr. Veerbhadrappa Dhabale", img: "images/Home/Dr.-Veerbhadrappa-Dhabale-230x230.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "2:00pm", href: "doctors/dr-veerbhadrappa-dhabale.html" },
            { doctor: "Dr. Basavashree Chimkode", img: "images/Home/basavashree.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-basavashree-chimkode.html" },
            { doctor: "Dr. P Sangeetha", img: "images/Home/sangeeta.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-p-sangeetha.html" }
          ],
          Thursday: [
            { doctor: "Dr. Umesh Megur", img: "images/Home/umesh-home.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "1:00pm", href: "doctors/dr-umesh-megur.html" },
            { doctor: "Dr. Veerbhadrappa Dhabale", img: "images/Home/Dr.-Veerbhadrappa-Dhabale-230x230.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "2:00pm", href: "doctors/dr-veerbhadrappa-dhabale.html" },
            { doctor: "Dr. Basavashree Chimkode", img: "images/Home/basavashree.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-basavashree-chimkode.html" },
            { doctor: "Dr. P Sangeetha", img: "images/Home/sangeeta.png", dept: "Cataract Lens Surgery Servies", from: "10:00am", to: "6:00pm", href: "doctors/dr-p-sangeetha.html" }
          ],
          Friday: [],
          Saturday: [
            { doctor: "Dr. Bharathi Megur", img: "images/Home/Drbhaarthi-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "11:00am", to: "3:00pm", href: "doctors/dr-bharathi-megur.html" }
          ],
          Sunday: []
        }
      },
      {
        time: "4:30pm",
        slots: {
          Monday: [
            { doctor: "Dr. Bharathi Megur", img: "images/Home/Drbhaarthi-removebg-preview.png", dept: "Pharmacy", from: "4:30pm", to: "7:30pm", href: "doctors/dr-bharathi-megur.html" }
          ],
          Tuesday: [],
          Wednesday: [
            { doctor: "Dr. Bharathi Megur", img: "images/Home/Drbhaarthi-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "4:30pm", to: "7:30pm", href: "doctors/dr-bharathi-megur.html" }
          ],
          Thursday: [
            { doctor: "Dr. Bharathi Megur", img: "images/Home/Drbhaarthi-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "4:30pm", to: "7:30pm", href: "doctors/dr-bharathi-megur.html" }
          ],
          Friday: [],
          Saturday: [
            { doctor: "Dr. Bharathi Megur", img: "images/Home/Drbhaarthi-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "4:30pm", to: "7:30pm", href: "doctors/dr-bharathi-megur.html" }
          ],
          Sunday: []
        }
      },
      {
        time: "6:00pm",
        slots: {
          Monday: [
            { doctor: "Dr. Deepak Megur", img: "images/Home/Dr-Deepak-Pic-300x300-removebg-preview.png", dept: "Glaucoma Services", from: "6:00pm", to: "8:00pm", href: "doctors/dr-deepak-megur.html" }
          ],
          Tuesday: [
            { doctor: "Dr. Deepak Megur", img: "images/Home/Dr-Deepak-Pic-300x300-removebg-preview.png", dept: "Glaucoma Services", from: "6:00pm", to: "8:00pm", href: "doctors/dr-deepak-megur.html" }
          ],
          Wednesday: [],
          Thursday: [],
          Friday: [
            { doctor: "Dr. Deepak Megur", img: "images/Home/Dr-Deepak-Pic-300x300-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "6:00pm", to: "8:00pm", href: "doctors/dr-deepak-megur.html" }
          ],
          Saturday: [
            { doctor: "Dr. Deepak Megur", img: "images/Home/Dr-Deepak-Pic-300x300-removebg-preview.png", dept: "Cataract Lens Surgery Servies", from: "6:00pm", to: "8:00pm", href: "doctors/dr-deepak-megur.html" }
          ],
          Sunday: []
        }
      }
    ]
  },

  // ── CHARITY DIVISION ──────────────────────────────────────────
  charity: {
    title: "CHARITY DIVISION",
    subtitle: "Drushti Foundation",
    bgImage: "images/bg-charity.jpg",
    content: "Drushti Foundation, our Community Service Division Through this division we conduct free eye camps periodically and conduct free of cost cataract surgeries. We also conduct free eye checkup camps for diabetic patients on November 14, the World Diabetic Day. We also conduct free Glaucoma Detection Camp in March to commemorate with World Glaucoma Day.",
    president: "President: Dr. Umesh Megur",
    address: "Drushti Foundation,\nBehind Akkamahadevi College, Bidar 585401"
  },

  // ── INSURANCE / TPA ───────────────────────────────────────────
  insurance: {
    title: "Insurance/ TPA's Empanelment List",
    subtitle: "Third Party Administrators (TPAs) having tie-ups with MECC for cashless facilities ( Surgical Procedure only)",
    logos: [
      "images/insurance/30_clientlogo.jpg",
      "images/insurance/31_clientlogo.jpg",
      "images/insurance/32_clientlogo.jpg",
      "images/insurance/33_clientlogo.jpg",
      "images/insurance/34_clientlogo.jpg",
      "images/insurance/35_clientlogo-1.jpg",
      "images/insurance/36_clientlogo.jpg",
      "images/insurance/37_clientlogo.jpg",
      "images/insurance/38_clientlogo.jpg",
      "images/insurance/39_clientlogo.jpg",
      "images/insurance/aditya.png",
      "images/insurance/Bajaj.png",
      "images/insurance/cigna.png",
      "images/insurance/Ericson.png",
      "images/insurance/family-Health.png",
      "images/insurance/FHPL.png",
      "images/insurance/Future.png",
      "images/insurance/GHS.png",
      "images/insurance/Heritage-Health.png",
      "images/insurance/Icici.png",
      "images/insurance/Iffco.png",
      "images/insurance/Maxbupa.png",
      "images/insurance/Medi-Assist.png",
      "images/insurance/New-india-assu.png",
      "images/insurance/Paramount.png",
      "images/insurance/Reliance-general.png",
      "images/insurance/Religare.png",
      "images/insurance/Star.png",
      "images/insurance/Universal.png",
      "images/insurance/Vidal-Health.png"
    ],
    mandatoryDocs: {
      title: "Mandatory Documents For Insurance Filling",
      docs: [
        "1. Insurance/ TPA card or a copy of the policy",
        "2. Any government authorized ID proof of the patient like Aadhar card, Pan Card etc.",
        "3. Pan Card of the main policy holder."
      ],
      contact: "Contact Person Details   Rakesh  : <a href='tel:8884484206' class='mobile-only-link'>8884484206</a> , Manjunath  : <a href='tel:8884484204' class='mobile-only-link'>8884484204</a>"
    }
  },

  // ── TESTIMONIALS ──────────────────────────────────────────────
  testimonials: {
    bgImage: "images/bg-testimonials.png",
    items: [
      {
        img: "images/testimonial-avatar.png",
        quote: "",
        name: "Name",
        role: "Professor"
      },
      {
        img: "images/testimonial-avatar.png",
        quote: "",
        name: "testimonial",
        role: ""
      },
      {
        img: "images/testimonial-avatar2.png",
        quote: "",
        name: "testimonial",
        role: ""
      }
    ]
  },

  // ── FOOTER ────────────────────────────────────────────────────
  footer: {
    logo: "images/logo.png",
    about: "Megur Eye Care Centre has come in to existence in 1980 with intention of providing quality eye care to patients in backward district of Bidar in Karnataka State.",
    quickLinks: {
      title: "Quick Links",
      links: [
        { label: "Home", href: "index.html" },
        { label: "About Us", href: "about.html" },
        { label: "Services", href: "services.html" },
        { label: "Doctors", href: "doctors.html" },
        { label: "Gallery", href: "gallery.html" },
        { label: "Contact", href: "contact.html" }
      ]
    },
    services: {
      title: "Our Services",
      links: [
        { label: "Comprehensive Eye Care", href: "departments/comprehensive-eye-care.html" },
        { label: "Cataract Lens Surgery", href: "departments/cataract-lens-surgery.html" },
        { label: "Glaucoma Services", href: "departments/glaucoma-services.html" },
        { label: "Retina Eye Care", href: "departments/retina-eye-care.html" },
        { label: "Diabetic Eye Care", href: "departments/diabetic-eye-care.html" },
        { label: "Contact Lens", href: "departments/contact-lens.html" }
      ]
    },
    contact: {
      title: "Contact Info",
      address: "Bidar, Karnataka, India 585401",
      phone: "<a href='tel:8884484200' class='mobile-only-link'>8884484200</a>, <a href='tel:9483442703' class='mobile-only-link'>9483442703</a>",
      email: "megureyecare@gmail.com",
      hours: "Mon-Sat: 10:00am - 08:00pm"
    },
    social: {
      facebook: "#",
      twitter: "#",
      youtube: "#",
      instagram: "#"
    },
    copyright: "© Copyright Megur Eye Care 2017. All Right Reserved. Designed and Developed by <a href=\"https://hiideals.com/\" target=\"_blank\">Hiideals</a>"
  },

  // ── CONTACT PAGE ──────────────────────────────────────────────
  contact: {
    pageTitle: "Contact",
    branches: [
      {
        name: "Megur Eye Care Centre – Bidar",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3797.2!2d76.9!3d17.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDU0JzAwLjAiTiA3NsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
        address: "Megur Eye Care Centre, Bidar - 585401, Karnataka",
        phone: "8884484200",
        email: "megureyecare@gmail.com"
      },
      {
        name: "Megur Eye Care Centre – Basavakalyan",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3797.2!2d76.9!3d17.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDU0JzAwLjAiTiA3NsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567891",
        address: "Megur Eye Care Centre, Basavakalyan, Karnataka",
        phone: "9483442703",
        email: "megureyecare@gmail.com"
      },
      {
        name: "Megur Eye Care Centre – Zahirabad",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3797.2!2d76.9!3d17.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDU0JzAwLjAiTiA3NsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567892",
        address: "Megur Eye Care Centre, Zahirabad, Karnataka",
        phone: "8884484204",
        email: "megureyecare@gmail.com"
      }
    ]
  },

  // ── ABOUT PAGE ────────────────────────────────────────────────
  aboutPage: {
    pageTitle: "About Us",
    bannerImg: "images/banner.jpg",
    sections: [
      {
        img: "images/Home/Slider4-700x568.png",
        title: "Welcome To <span>Megur Eye Care</span> <br>Centre Hospital",
        subtitle: "Megur Eye Care Centre has come in to existence in 1980 with intention of providing quality eye care to patients in backward district of Bidar in Karnataka State.",
        body: [
          "Dr Umesh Megur, chief of the hospital, who was in Government job resigned and started this set up. The Hospital made a humble beginning in a rented building consultation and surgical services with just 3 beds.",
          "It was time of refraction with listers bulb and Intra Capsular Cataract Extraction. In 1992, the hospital was shifted to it's own small building of 800 Sft Consultation area and 10 beds. The services offered were kept up to date and IOL surgery was started in 1990."
        ]
      }
    ]
  }
};

// Make available globally
window.SITE = SITE;
