// MOBILE MENU

function toggleMenu() {

    const nav = document.getElementById("navLinks");

    nav.classList.toggle("active");

}


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});


// WHATSAPP BOOKING

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const phone = document.getElementById("phone").value;

    const service = document.getElementById("service").value;

    const date = document.getElementById("date").value;

    const message = document.getElementById("message").value;


    // REPLACE WITH YOUR BOUTIQUE WHATSAPP NUMBER

    const whatsappNumber = "91XXXXXXXXXX";


    const bookingMessage =

`LUCKY FASHION BOUTIQUE - BOOKING

Customer Name: ${name}

Phone Number: ${phone}

Service: ${service}

Appointment Date: ${date}

Design Details: ${message}

I would like to book an appointment.`;


    const url =

    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(bookingMessage);


    window.open(url, "_blank");

});


// SET MINIMUM BOOKING DATE

document.getElementById("date").min =
    new Date().toISOString().split("T")[0];
