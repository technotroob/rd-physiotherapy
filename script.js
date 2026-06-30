/* ==========================================================================
   RD PHYSIOTHERAPY - DYNAMIC INTERACTIVE LOGIC (script.js)
   ========================================================================== */

// 1. Service Data for Dynamic Details Modal
const servicesData = {
  "back-pain": {
    title: "Back pain",
    overview: "Comprehensive evaluation and treatment for acute/chronic back pain, sciatica, and lumbar disc slips.",
    symptoms: "Dull aching pain in the lower back, shooting leg pain (sciatica), muscle spasms, morning stiffness, and pain while standing or sitting.",
    benefits: "Eliminated back pain, restored lumbar flexibility, reinforced core stabilizers, corrected posture, and decreased risk of recurrence.",
    process: "Includes clinical mechanical spinal assessment, manual therapy, nerve flossing, core stabilization exercises, and spinal decompression techniques.",
    recovery: "Acute back pain resolves in 2 to 4 weeks, whereas chronic disk-related pain improves over a 6 to 8-week program."
  },
  "shoulder-pain": {
    title: "Shoulder pain",
    overview: "Rehabilitation for shoulder impingement, frozen shoulder, and rotator cuff strains to restore arm mobility.",
    symptoms: "Pain when reaching overhead, shoulder weakness, pain when sleeping on the arm, and catching sensations in the joint.",
    benefits: "Restored shoulder range of motion, enhanced rotator cuff strength, improved shoulder blade alignment, and pain-free overhead movement.",
    process: "Uses joint mobilization, rotator cuff strengthening, chest muscle stretching, and scapular stabilization drills.",
    recovery: "Mild shoulder strain recovers in 3 to 5 weeks, while adhesive capsulitis progresses over 2 to 4 months."
  },
  "knee-pain": {
    title: "Knee pain",
    overview: "Rehabilitation for knee arthritis, ligament injuries (ACL/MCL), and meniscus tears to delay or prevent surgery.",
    symptoms: "Pain when climbing stairs, knee swelling, popping noises, instability, and difficulty bending or straightening the knee.",
    benefits: "Reduced pain and inflammation, rebuilt quadriceps and hamstring support, enhanced joint stability, and restored walking stride.",
    process: "Includes joint mobilization, quad strengthening, alignment training, patellar taping, and progressive balance work.",
    recovery: "Significant reduction in pain and joint stability improvements occur in 4 to 6 weeks."
  },
  "foot-ankle": {
    title: "Foot and ankle pain",
    overview: "Targeted therapy for heel pain (plantar fasciitis), ankle sprains, and structural foot strain.",
    symptoms: "Sharp heel pain in the morning, ankle swelling after walking, Achilles tendon pain, and loss of foot arch flexibility.",
    benefits: "Resolved heel and foot pain, restored ankle stability, corrected foot mechanics, and improved running/walking gaits.",
    process: "Integrates deep myofascial release, joint mobilization, calf stretching, intrinsic foot muscle strengthening, and gait re-education.",
    recovery: "Acute sprains resolve in 2 to 4 weeks, while chronic plantar fasciitis settles within 6 to 8 weeks."
  },
  "arthritis": {
    title: "Arthritis treatment",
    overview: "Specialized non-surgical joint management and pain relief programs for Osteoarthritis and Rheumatoid Arthritis.",
    symptoms: "Persistent joint ache, morning stiffness lasting over 30 minutes, joint swelling, warm joints, and restricted mobility during daily tasks.",
    benefits: "Alleviated pain, improved joint lubrication, strengthened joint-supporting muscles, prevented deformities, and restored active daily function.",
    process: "Features low-impact aerobic exercises, joint mobilization, cold/heat therapy, active muscle strengthening, and instruction on joint-protection ergonomics.",
    recovery: "Stiffness and pain levels decrease significantly within 4 to 6 weeks of structured management."
  },
  "balance": {
    title: "Balance exercise therapy",
    overview: "Proprioceptive and coordination training designed to restore stability, gait balance, and prevent fall risks.",
    symptoms: "Frequent stumbling, fear of falling when walking, balance loss on turning, and needing visual support or holding onto furniture.",
    benefits: "Enhanced stability, rebuilt lower-body strength, increased walking speed, and reduced risk of trips or falls.",
    process: "Involves custom balance drills (tandem walking, single-leg stance), core strengthening, coordination exercises, and sensory integration training.",
    recovery: "Measurable improvements in balance indicators and confidence are achieved in 6 to 8 weeks."
  },
  "geriatric": {
    title: "Geriatric physiotherapy",
    overview: "Compassionate clinical rehabilitation tailored for elderly patients to manage age-related mobility decline.",
    symptoms: "Generalized muscle weakness, slow walking, joint stiffness, fear of falling, and difficulty rising from chairs.",
    benefits: "Maintained functional independence, alleviated joint stiffness, improved daily endurance, and restored safe walking patterns.",
    process: "Combines gentle joint range of motion, low-impact muscle strengthening, breathing exercises, and balance safety training.",
    recovery: "Daily functional endurance and mobility show clear improvements within 4 to 6 weeks."
  },
  "paediatric": {
    title: "Paediatric physiotherapy",
    overview: "Gentle therapeutic exercises helping infants and children meet developmental milestones and correct posture.",
    symptoms: "Delayed milestones (sitting, crawling, walking), head tilted to one side (torticollis), tip-toe walking, and poor core tone.",
    benefits: "Achieved age-appropriate movement milestones, optimized joint alignment, improved muscle coordination, and enhanced active play.",
    process: "Play-based active therapy, gentle stretching, balance games, neurodevelopmental facilitation, and parent positioning guides.",
    recovery: "Varies by condition; early intervention in developmental delays yields the fastest progress in 1 to 3 months."
  },
  "neurological": {
    title: "Neurological physiotherapy",
    overview: "Motor recovery and functional re-training for post-stroke, paralysis, and Parkinson's disease patients.",
    symptoms: "Weakness or paralysis on one side (hemiplegia), muscle spasticity, coordination loss, tremors, and walking deficits.",
    benefits: "Promotes neuroplasticity, restores limb coordination, improves balance, reduces stiffness, and enhances daily self-care independence.",
    process: "Employs Neurodevelopmental Therapy (NDT), balance boards, gait training, task-oriented repetitive training, and caregiver coordination.",
    recovery: "Neurological recovery is a progressive journey, with measurable improvements seen month-over-month."
  },
  "vestibular": {
    title: "Vestibular rehabilitation",
    overview: "Targeted balance exercises and particle repositioning maneuvers to resolve vertigo, dizziness, and inner ear deficits.",
    symptoms: "Spinning sensation (vertigo), dizziness when turning the head, feeling off-balance, lightheadedness, and nausea.",
    benefits: "Eliminated vertigo attacks, restored steady walking balance, reduced fall risk, and eliminated motion-induced dizziness.",
    process: "Features particle repositioning maneuvers (like Epley maneuver), gaze stabilization drills, and balance habituation training.",
    recovery: "Benign positional vertigo (BPPV) resolves in 1 to 3 sessions; complex vestibular weakness improves in 3 to 5 weeks."
  },
  "spinal-injuries": {
    title: "Spinal injuries",
    overview: "Advanced neuro-rehabilitation following spinal cord trauma or complex disk surgeries to rebuild independence.",
    symptoms: "Limb weakness or paralysis, loss of sensation, muscle spasms, autonomic instability, and functional movement loss.",
    benefits: "Maximized functional capacity of intact nerve pathways, prevented joint contractures, strengthened supportive muscles, and wheelchair training.",
    process: "Includes passive and active stretching, tilt-table verticalization, intensive upper/lower body strengthening, and functional independence training.",
    recovery: "Long-term progressive rehabilitation with steady improvements showing over months and years."
  },
  "post-surgical": {
    title: "Post-surgical rehabilitation",
    overview: "Structured recovery post Total Knee Replacement, Hip Replacement, and fracture fixations.",
    symptoms: "Incision area pain, muscle wasting due to inactivity, severe joint stiffness, swelling, and difficulty walking.",
    benefits: "Prevented scar tissue restriction, rebuilt muscle volume, restored joint range of motion, and reclaimed a normal walking pattern.",
    process: "Involves gentle early mobilization, swelling drainage, gradual weight-bearing progression, gait training, and active strengthening.",
    recovery: "Initial joint mobility returns in 4 to 6 weeks, with full functional strength restored in 3 to 6 months."
  },
  "aquatic": {
    title: "Aquatic physiotherapy",
    overview: "Therapeutic exercises conducted in water, utilizing buoyancy to reduce stress on joints while rebuilding strength and cardiac endurance.",
    symptoms: "Severe pain on weight-bearing joints, acute osteoarthritis, post-surgical walking pain, extreme muscle deconditioning, balance deficits.",
    benefits: "Reduced gravity-induced joint stress, improved range of motion, muscle strength through natural water resistance, and enhanced patient confidence.",
    process: "Conducted in warm water pools under therapist supervision, starting with passive buoyancy-aided range of motion and progressing to active resistance exercises.",
    recovery: "Significant increases in joint mobility are observed within 3 to 4 weeks of regular sessions."
  },
  "physical-therapy": {
    title: "Physical therapy",
    overview: "General clinical rehabilitation designed to improve muscle strength, restore physical function, and enhance overall quality of life.",
    symptoms: "Joint stiffness, muscle weakness, restricted mobility, fatigue during activities, and generalized body aches.",
    benefits: "Enhanced flexibility, improved circulation, rebuilt muscular endurance, corrected movement patterns, and long-term musculoskeletal wellness.",
    process: "Starts with a comprehensive postural and gait assessment, followed by customized stretching, guided strengthening, manual therapy, and structural alignment exercises.",
    recovery: "General physical conditioning improves within 2 to 4 weeks of consistent therapy."
  },
  "therapeutic-exercise": {
    title: "Therapeutic exercise",
    overview: "Evidence-based exercise prescriptions designed to target specific muscle groups, correct posture, and build stamina.",
    symptoms: "Physical deconditioning, poor posture (slouching), recurrent muscle strains, and core weakness.",
    benefits: "Corrected posture, built muscular resilience, alleviated chronic strains, and improved athletic performance.",
    process: "Begins with a movement quality screening, followed by customized progressive strength, core stabilization, and flexibility routines.",
    recovery: "Noticeable posture improvements and core strength are achieved in 6 to 8 weeks."
  }
};

// 3. Execution on DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  
  // A. Sticky Header Logic
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });

  // B. Mobile Menu Navigation
  const menuToggle = document.getElementById("menu-toggle");
  const mobileOverlay = document.getElementById("mobile-overlay");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const toggleMenu = () => {
    menuToggle.classList.toggle("active");
    mobileOverlay.classList.toggle("active");
    document.body.style.overflow = mobileOverlay.classList.contains("active") ? "hidden" : "auto";
  };

  menuToggle.addEventListener("click", toggleMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileOverlay.classList.contains("active")) {
        toggleMenu();
      }
    });
  });

  // C. Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // D. Active Navigation Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // E. Service Modals (Drawer Details) System
  const modalOverlay = document.getElementById("service-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalOverview = document.getElementById("modal-overview");
  const modalSymptoms = document.getElementById("modal-symptoms");
  const modalBenefits = document.getElementById("modal-benefits");
  const modalProcess = document.getElementById("modal-process");
  const modalRecovery = document.getElementById("modal-recovery");
  const modalBookingBtn = document.getElementById("modal-booking-btn");
  const serviceCardsCta = document.querySelectorAll(".service-cta");

  const openServiceModal = (serviceId) => {
    const data = servicesData[serviceId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;
    modalSymptoms.textContent = data.symptoms;
    modalBenefits.textContent = data.benefits;
    modalProcess.textContent = data.process;
    modalRecovery.textContent = data.recovery;

    // Prefill condition dropdown in form when they click book from a service
    const conditionSelect = document.getElementById("condition");
    if (conditionSelect) {
      // Find options in dropdown and match name
      for (let option of conditionSelect.options) {
        if (option.value.toLowerCase().includes(serviceId.replace("-pain", "").replace("-rehab", "")) || 
            option.text.toLowerCase().includes(data.title.toLowerCase().replace(" physiotherapy", ""))) {
          conditionSelect.value = option.value;
          break;
        }
      }
    }

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeServiceModal = () => {
    modalOverlay.classList.remove("active");
    if (!mobileOverlay.classList.contains("active")) {
      document.body.style.overflow = "auto";
    }
  };

  serviceCardsCta.forEach(btn => {
    btn.addEventListener("click", () => {
      const serviceId = btn.getAttribute("data-service");
      openServiceModal(serviceId);
    });
  });

  modalClose.addEventListener("click", closeServiceModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeServiceModal();
    }
  });

  modalBookingBtn.addEventListener("click", () => {
    closeServiceModal();
    const contactSection = document.getElementById("contact");
    contactSection.scrollIntoView({ behavior: "smooth" });
  });

  // G. Booking Form Submission & Toast System
  const bookingForm = document.getElementById("booking-form");
  const toastContainer = document.getElementById("toast-container");

  const showToast = (title, message) => {
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.innerHTML = `
      <svg class="toast-success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <div class="toast-content">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
    `;
    toastContainer.appendChild(toast);

    // Trigger transition
    setTimeout(() => {
      toast.classList.add("active");
    }, 10);

    // Auto-remove toast
    setTimeout(() => {
      toast.classList.remove("active");
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 5000);
  };

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Client-side Form Validation
    let hasError = false;
    const errors = bookingForm.querySelectorAll(".form-error");
    errors.forEach(err => err.remove()); // Clear previous errors

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const conditionSelect = document.getElementById("condition");
    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");
    const visitTypeInput = bookingForm.querySelector('input[name="visit-type"]:checked');

    const addError = (element, message) => {
      const errSpan = document.createElement("span");
      errSpan.classList.add("form-error");
      errSpan.textContent = message;
      element.parentElement.appendChild(errSpan);
      hasError = true;
    };

    // Name check
    if (nameInput.value.trim().length < 3) {
      addError(nameInput, "Please enter your full name (minimum 3 characters).");
    }

    // Phone check (Indian phone number formats: 10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneInput.value.replace(/[^0-9]/g, ""))) {
      addError(phoneInput, "Please enter a valid 10-digit Indian phone number.");
    }

    // Email check (optional but validated if entered)
    if (emailInput.value.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        addError(emailInput, "Please enter a valid email address.");
      }
    }

    // Condition select check
    if (conditionSelect.value === "") {
      addError(conditionSelect, "Please select a condition/treatment area.");
    }

    // Date check
    if (dateInput.value === "") {
      addError(dateInput, "Please select a preferred date.");
    } else {
      const selectedDate = new Date(dateInput.value);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        addError(dateInput, "Selected date cannot be in the past.");
      }
    }

    // Time check
    if (timeInput.value === "") {
      addError(timeInput, "Please select a preferred time.");
    }

    if (hasError) {
      // Find first error and scroll to it
      const firstError = bookingForm.querySelector(".form-error");
      if (firstError) {
        firstError.parentElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    // Capture booking values
    const bookingDetails = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      email: emailInput.value.trim(),
      condition: conditionSelect.options[conditionSelect.selectedIndex].text,
      date: dateInput.value,
      time: timeInput.value,
      visitType: visitTypeInput ? visitTypeInput.value : "Clinic Visit",
      message: document.getElementById("message").value.trim(),
      submittedAt: new Date().toISOString()
    };

    // Log inquiry to browser console (to show developer validation)
    console.log("=== APPOINTMENT BOOKING INQUIRY REGISTERED ===");
    console.log(bookingDetails);
    console.log("==============================================");

    // Show custom toast notification
    showToast(
      "Appointment Inquiry Sent!",
      `Thank you, ${bookingDetails.name}. Dr. Raghvendra will contact you shortly on ${bookingDetails.phone}.`
    );

    // Reset Form
    bookingForm.reset();
  });
});
