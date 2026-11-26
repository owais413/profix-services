
/* ==========================================
   PROFIX SERVICES - COMPLETE JAVASCRIPT
========================================== */

// PROFIX SERVICES WHATSAPP NUMBER
const WHATSAPP_NUMBER = "923259254361";


// ==========================================
// 1. PAGE NAVIGATION
// ==========================================

function showPage(pageName) {

    const allPages = document.querySelectorAll("[data-page-section]");

    allPages.forEach(function(section) {

        section.classList.remove("active-page");

        if (section.dataset.pageSection === pageName) {
            section.classList.add("active-page");
        }

    });


    // Active navigation menu

    document.querySelectorAll("[data-page-link]").forEach(function(link) {

        link.classList.remove("active-link");

        if (link.dataset.pageLink === pageName) {
            link.classList.add("active-link");
        }

    });


    // Close mobile navigation

    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");

    if (navbar) {
        navbar.classList.remove("active");
    }

    if (menuToggle) {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }


    // Start the selected page from the top

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// 2. CLICK ON HOME, ABOUT, SERVICES, CONTACT
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = this.getAttribute("href");

        if (!target || target === "#") {
            return;
        }

        event.preventDefault();


        let pageName = target.replace("#", "");


        // Booking form belongs to Contact page

        if (pageName === "booking") {
            pageName = "contact";
        }


        const validPages = [
            "home",
            "about",
            "services",
            "contact"
        ];


        if (!validPages.includes(pageName)) {
            return;
        }


        // Open the selected page

        showPage(pageName);


        // If a service card was clicked, select that service

        const selectedService = this.dataset.service;

        if (selectedService) {

            const serviceSelect =
                document.getElementById("customerService");

            if (serviceSelect) {
                serviceSelect.value = selectedService;
            }

        }


        // If booking was clicked, scroll to booking form

        if (target === "#booking") {

            setTimeout(function() {

                const bookingArea =
                    document.getElementById("booking");

                if (bookingArea) {

                    bookingArea.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }, 250);

        }

    });

});


// ==========================================
// 3. OPEN HOME PAGE WHEN WEBSITE LOADS
// ==========================================

showPage("home");


// ==========================================
// 4. MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function() {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });

}


// ==========================================
// 5. WHATSAPP BOOKING FORM
// ==========================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get customer information

        const name =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const service =
            document.getElementById("customerService").value;

        const address =
            document.getElementById("customerAddress").value.trim();

        const details =
            document.getElementById("customerMessage").value.trim();

        const formNote =
            document.getElementById("formNote");


        // Check required information

        if (!name || !phone || !service || !address) {

            formNote.textContent =
                "Please complete all required fields.";

            formNote.style.color = "#d62828";

            return;

        }


        // Prepare WhatsApp message

        const message =
            "Assalamualaikum Profix Services!\n\n" +

            "I would like to request a home service.\n\n" +

            "Customer Name: " + name + "\n" +

            "Phone Number: " + phone + "\n" +

            "Required Service: " + service + "\n" +

            "Service Address: " + address + "\n" +

            "Additional Details: " +
            (details || "Not provided") + "\n\n" +

            "Please contact me regarding this service request.\n\n" +

            "Thank you.";


        // Create WhatsApp link

        const whatsappURL =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);


        formNote.textContent =
            "WhatsApp is opening. Please press Send to submit your request.";

        formNote.style.color = "#159b46";


        // Open WhatsApp

        window.open(whatsappURL, "_blank");

    });

}


// ==========================================
// 6. AUTOMATIC FOOTER YEAR
// ==========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
