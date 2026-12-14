
// ==========================================
// TRAVELGO - MAIN JAVASCRIPT
// ==========================================

const API_URL = "http://localhost:5000/api";


// ==========================================
// SEARCH PACKAGES
// ==========================================

function searchPackages() {

    const destination = document.getElementById("destination");

    if (!destination) return;

    const selectedDestination = destination.value;

    if (selectedDestination) {
        window.location.href =
            "index.html#packages";
    } else {
        alert("Please select a destination.");
    }
}


// ==========================================
// BOOK PACKAGE
// ==========================================

function bookPackage(packageName) {

    window.location.href =
        "booking.html?package=" +
        encodeURIComponent(packageName);

}


// ==========================================
// SET BOOKING PACKAGE NAME
// ==========================================

const packageNameInput =
    document.getElementById("packageName");

if (packageNameInput) {

    const params = new URLSearchParams(
        window.location.search
    );

    const packageName = params.get("package");

    if (packageName) {
        packageNameInput.value = packageName;
    }
}


// ==========================================
// SET MINIMUM BOOKING DATE
// ==========================================

const today = new Date().toISOString().split("T")[0];

const bookingDateInput =
    document.getElementById("bookingDate");

if (bookingDateInput) {
    bookingDateInput.min = today;
}


// ==========================================
// SAVE BOOKING TO BACKEND
// ==========================================

const bookingForm =
    document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const bookingData = {

            fullName:
                document.getElementById("fullName").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            phone:
                document.getElementById("phone").value.trim(),

            packageName:
                document.getElementById("packageName").value,

            bookingDate:
                document.getElementById("bookingDate").value,

            travelers:
                Number(document.getElementById("numberOfTravelers").value)

        };

        try {

            const response = await fetch(
                `${API_URL}/bookings`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(bookingData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Booking failed.");
            }

            alert("Booking successful!");

            window.location.href = "my-bookings.html";

        } catch (error) {

            console.error("Booking Error:", error);

            alert(
                error.message ||
                "Unable to connect to the server."
            );

        }

    });

}


// ==========================================
// DISPLAY MY BOOKINGS
// ==========================================

const bookingsContainer =
    document.getElementById("bookingsContainer");

if (bookingsContainer) {

    loadBookings();

}

async function loadBookings() {

    try {

        const response = await fetch(
            `${API_URL}/bookings`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to load bookings.");
        }

        const bookings = result.bookings || [];

        if (bookings.length === 0) {

            bookingsContainer.innerHTML =
                "<p>No bookings found.</p>";

            return;

        }

        bookingsContainer.innerHTML = bookings.map(booking => `

            <div class="booking-card">

                <h3>${escapeHTML(booking.packageName)}</h3>

                <p>
                    <strong>Name:</strong>
                    ${escapeHTML(booking.fullName)}
                </p>

                <p>
                    <strong>Email:</strong>
                    ${escapeHTML(booking.email)}
                </p>

                <p>
                    <strong>Phone:</strong>
                    ${escapeHTML(booking.phone)}
                </p>

                <p>
                    <strong>Travel Date:</strong>
                    ${escapeHTML(booking.bookingDate)}
                </p>

                <p>
                    <strong>Travelers:</strong>
                    ${escapeHTML(booking.travelers)}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${escapeHTML(booking.status)}
                </p>

            </div>

        `).join("");

    } catch (error) {

        console.error("Fetch Bookings Error:", error);

        bookingsContainer.innerHTML =
            "<p>Unable to load bookings. Please try again.</p>";

    }

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


// ==========================================
// USER REGISTRATION
// ==========================================

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        // Validate phone number
        if (!/^\d{10}$/.test(phone)) {

            alert("Please enter a valid 10-digit phone number.");

            return;

        }


        // Validate password
        if (password.length < 6) {

            alert("Password must contain at least 6 characters.");

            return;

        }


        // Confirm password
        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;

        }


        const userData = {

            fullName,
            email,
            phone,
            password

        };


        try {

            const response = await fetch(
                `${API_URL}/users/register`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(userData)

                }
            );

            const result = await response.json();

            if (!response.ok) {

                throw new Error(
                    result.message || "Registration failed."
                );

            }

            alert("Registration successful! Please login.");

            window.location.href = "login.html";

        } catch (error) {

            console.error("Registration Error:", error);

            alert(
                error.message ||
                "Unable to connect to the backend server."
            );

        }

    });

}


// ==========================================
// LOGIN FORM - TEMPORARY DEMO
// ==========================================

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Login API will be connected in the next step.");

    });

}
