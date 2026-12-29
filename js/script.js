// =============================================
// EventSphere - CA2 Group Project
// Web Design and Client Side Scripting
//
// JavaScript Development: Dino Penko
//
// Pages:
// - Tickets
// - Contact
//
// Shared Functionality:
// - Back to Top navigation
//
// Tickets Functionality:
// - Dynamic event selection and information
// - Event-specific ticket pricing
// - Ticket quantity and cost calculations
// - Five-step booking process
// - Booking form validation
// - Booking reference generation
// - Facsimile ticket generation and printing
//
// Contact Functionality:
// - Contact form validation
// - Demonstration form submission
//
// AI-assisted/generated sections are identified
// in the relevant code comments and documented
// in the project's AI Declaration.
//
// =============================================

"use strict";

document.addEventListener("DOMContentLoaded", function () {

		// =====================================
		// Back to Top Button
		// =====================================
		const backToTopButton = document.getElementById("backToTopButton");

		if (backToTopButton) {

			// Show the button after the visitor has scrolled down the page.
			window.addEventListener("scroll",
				function () {
					if (window.scrollY > 150) {
						backToTopButton.classList.add("show");
					} else {
						backToTopButton.classList.remove("show");
					}
				}
			);

			// Smoothly return to the top.
			backToTopButton.addEventListener("click", function () {
					window.scrollTo({top: 0,
						behavior: "smooth"
					});
				}
			);
		}

		/*
		Contact form validation

		The validation approach builds on concepts used
		during CA1 and was developed further.

		The form checks required fields, email and phone
		formats, enquiry type, message length and consent.

		The form is a demonstration and does not send data
		to a server.
		*/
		
		// =====================================
		// Contact Form
		// =====================================
		const contactForm = document.getElementById("contactForm");

		if (contactForm) {

			// =================================
			// Contact Form Elements
			// =================================
			const contactName = document.getElementById("contactName");
			const contactNameError = document.getElementById("contactNameError");
			
			// Mail validation
			const contactEmail = document.getElementById("contactEmail");
			const contactEmailError = document.getElementById("contactEmailError");

			// Reuse the same email pattern used in the Tickets booking form and CA1
			const contactEmailPattern =
				/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;	
				
			// Phone validation
			const contactPhone = document.getElementById("contactPhone");
			const contactPhoneError = document.getElementById("contactPhoneError");

			// Same phone pattern used by Tickets, starts with + and allows digits and spaces.
			const contactPhonePattern = /^\+[0-9\s]{7,20}$/;
				
			// Enquiry 
			const enquiryType = document.getElementById("enquiryType");
			const enquiryTypeError = document.getElementById("enquiryTypeError");
				
			// Message field
			const contactMessage = document.getElementById("contactMessage");
			const contactMessageError = document.getElementById("contactMessageError");

			// Checkbox
			const contactConsent = document.getElementById("contactConsent");
			const contactConsentError = document.getElementById("contactConsentError");

			// Button
			const contactSubmitButton = document.getElementById("contactSubmitButton");

			// Success sent
			const contactSuccessMessage = document.getElementById("contactSuccessMessage");

			// =================================
			// Validate Full Name
			// =================================
			function validateContactName() {
				const nameValue = contactName.value.trim();

				// Clear previous validation state.
				contactName.classList.remove("field-error", "field-valid");
				contactNameError.textContent = "";

				// Full name is required.
				if (!nameValue) {
					contactName.classList.add("field-error");
					contactNameError.textContent = "Please enter your full name.";
					return false;
				}

				// Name is valid.
				contactName.classList.add("field-valid");
				return true;
			}

			// =================================
			// Full Name Events
			// =================================
			contactName.addEventListener("input", function () {
					// Remove the error while the visitor corrects the field.
					contactName.classList.remove("field-error", "field-valid");
					contactNameError.textContent = "";
					updateContactSubmitButton();
				}
			);

			contactName.addEventListener("blur", function () {
					validateContactName();
					updateContactSubmitButton();
				}
			);
			
			// =================================
			// Email Events
			// =================================
			contactEmail.addEventListener("input", function () {
					// Remove validation styling while the visitor corrects the field.
					contactEmail.classList.remove("field-error", "field-valid");
					contactEmailError.textContent = "";
					updateContactSubmitButton();
				}
			);

			contactEmail.addEventListener("blur", function () {
					validateContactEmail();
					updateContactSubmitButton();
				}
			);
			
			// =================================
			// Phone Events
			// =================================
			contactPhone.addEventListener("input", function () {
					contactPhone.classList.remove("field-error", "field-valid");
					contactPhoneError.textContent = "";
					updateContactSubmitButton();
				}
			);

			contactPhone.addEventListener("blur", function () {
					validateContactPhone();
					updateContactSubmitButton();
				}
			);
			
			// =================================
			// Enquiry Type Event
			// =================================
			enquiryType.addEventListener("change", function () {
					validateEnquiryType();
					updateContactSubmitButton();
				}
			);
			
			// =================================
			// Message Events
			// =================================
			contactMessage.addEventListener("input", function () {
					// Remove validation styling while the visitor edits the message.
					contactMessage.classList.remove("field-error", "field-valid");
					contactMessageError.textContent = "";
					updateContactSubmitButton();
				}
			);

			contactMessage.addEventListener("blur", function () {
					validateContactMessage();
					updateContactSubmitButton();
				}
			);
			
			// =================================
			// Consent Event
			// =================================
			contactConsent.addEventListener("change", function () {
					validateContactConsent();
					updateContactSubmitButton();
				}
			);			
			
			// =================================
			// Validate Email Address
			// =================================
			function validateContactEmail() {
				const emailValue = contactEmail.value.trim();

				// Clear previous validation state.
				contactEmail.classList.remove("field-error", "field-valid");
				contactEmailError.textContent = "";

				// Email is required.
				if (!emailValue) {
					contactEmail.classList.add("field-error");
					contactEmailError.textContent = "Please enter your email address.";
					return false;
				}

				// Email must use a valid format.
				if (!contactEmailPattern.test(emailValue)) {
					contactEmail.classList.add("field-error");
					contactEmailError.textContent = "Please enter a valid email address.";
					return false;
				}

				// Email is valid.
				contactEmail.classList.add("field-valid");
				return true;
			}
			
			// =================================
			// Validate Optional Phone
			// =================================
			function validateContactPhone() {
				const phoneValue = contactPhone.value.trim();

				// Clear previous validation state.
				contactPhone.classList.remove("field-error", "field-valid");
				contactPhoneError.textContent = "";

				// Phone is optional. Empty is therefore valid.
				if (!phoneValue) {
					return true;
				}

				// If entered, check the format.
				if (!contactPhonePattern.test(phoneValue)) {
					contactPhone.classList.add("field-error");
					contactPhoneError.textContent = "Please enter a valid phone number beginning with +.";
					return false;
				}

				// Phone number is valid.
				contactPhone.classList.add("field-valid");
				return true;
			}
			
			// =================================
			// Validate Enquiry Type
			// =================================
			function validateEnquiryType() {
				const enquiryValue = enquiryType.value;

				// Clear previous validation state.
				enquiryType.classList.remove("field-error", "field-valid");
				enquiryTypeError.textContent = "";

				// User must choose an enquiry type.
				if (!enquiryValue) {
					enquiryType.classList.add("field-error");
					enquiryTypeError.textContent = "Please select an enquiry type.";
					return false;
				}

				// Selection is valid.
				enquiryType.classList.add("field-valid");
				return true;
			}
			
			// =================================
			// Validate Message
			// =================================
			function validateContactMessage() {
				const messageValue = contactMessage.value.trim();

				// Clear previous validation state.
				contactMessage.classList.remove("field-error", "field-valid");
				contactMessageError.textContent = "";

				// Message is required.
				if (!messageValue) {
					contactMessage.classList.add( "field-error");
					contactMessageError.textContent = "Please enter your message.";
					return false;
				}

				// Message must contain at least 10 characters.
				if (messageValue.length < 10) {
					contactMessage.classList.add("field-error");
					contactMessageError.textContent = "Please enter at least 10 characters.";
					return false;
				}

				// Message is valid.
				contactMessage.classList.add("field-valid");
				return true;
			}
			
			// =================================
			// Validate Consent Checkbox
			// =================================
			function validateContactConsent() {
				contactConsent.classList.remove("field-error");
				contactConsentError.textContent = "";

				if (!contactConsent.checked) {
					contactConsent.classList.add("field-error");
					contactConsentError.textContent = "Please confirm that you understand this is a demonstration form.";
					return false;
				}
				return true;
			}
			
			// =================================
			// Check Complete Contact Form
			// =================================
			function contactFormIsValid() {
				const nameValid = contactName.value.trim() !== "";
				const emailValid = contactEmail.value.trim() !== "" && contactEmailPattern.test(contactEmail.value.trim());
				const phoneValue = contactPhone.value.trim();
				const phoneValid = phoneValue === "" || contactPhonePattern.test(phoneValue);
				const enquiryValid = enquiryType.value !== "";
				const messageValue = contactMessage.value.trim();
				const messageValid = messageValue.length >= 10;
				const consentValid = contactConsent.checked;

				return (
					nameValid &&
					emailValid &&
					phoneValid &&
					enquiryValid &&
					messageValid &&
					consentValid
				);
			}
			
			// =================================
			// Enable / Disable Send Button
			// =================================
			function updateContactSubmitButton() {

				// The visitor has started a new message, so restore the normal button label.
				contactSubmitButton.textContent = "Send Message";

				// Hide the previous confirmation when the visitor begins another enquiry.
				contactSuccessMessage.classList.add("d-none");

				// Enable the button only when thecomplete form is valid.
				contactSubmitButton.disabled = !contactFormIsValid();
			}
			
			// =================================
			// Initial Contact Form State
			// =================================
			updateContactSubmitButton();
			
			// =================================
			// Contact Form Submission
			// =================================
			contactForm.addEventListener("submit", function (event) {

					// Prevent a real form submission.
					event.preventDefault();

					// Run all validation again before accepting the demonstration message.
					const nameValid = validateContactName();
					const emailValid = validateContactEmail();
					const phoneValid = validateContactPhone();
					const enquiryValid = validateEnquiryType();
					const messageValid = validateContactMessage();
					const consentValid = validateContactConsent();

					// Stop if anything is invalid.
					if (
						!nameValid ||
						!emailValid ||
						!phoneValid ||
						!enquiryValid ||
						!messageValid ||
						!consentValid
					) {
						updateContactSubmitButton();
						return;
					}

					// =================================
					// Demonstration Success
					// =================================
					contactSuccessMessage.classList.remove("d-none");

					// Disable Send Message so the visitor cannot repeatedly submit the same form.
					contactSubmitButton.disabled = true;
					
					// Reset the form fields.
					contactForm.reset();

					// Remove validation colours.
					contactName.classList.remove("field-error", "field-valid");
					contactEmail.classList.remove("field-error", "field-valid");
					contactPhone.classList.remove("field-error", "field-valid");
					enquiryType.classList.remove("field-error", "field-valid");
					contactMessage.classList.remove("field-error", "field-valid");

					// Clear validation messages.
					contactNameError.textContent = "";
					contactEmailError.textContent = "";
					contactPhoneError.textContent = "";
					enquiryTypeError.textContent = "";
					contactMessageError.textContent = "";
					contactConsentError.textContent = "";

					// Change the button text.
					contactSubmitButton.textContent = "Message Received";
				}
			);
		}
		
        // =====================================
        // Check if this is Tickets Page
        // =====================================
        const ticketOptions = document.querySelectorAll(".ticket-option");

        // Stop the Tickets code when ticket controls are not present.
        if (ticketOptions.length === 0) {
            return;
        }


		/*
		AI-assisted integration code

		The event data structure and integration approach were
		developed with Microsoft Copilot assistance.

		Event names, descriptions and base prices were taken
		from the Events page developed by Laura.

		Additional demonstration data, including dates, times
		and venues, was created during integration.

		The code was subsequently modified and tested
		throughout the EventSphere development process.

		See the AI Declaration.
		*/

		// =====================================
		// Event Data
		// =====================================
		const events = {
			music: {
				name: "Dublin Live Music Festival",
				category: "Music",
				description: "Experience an unforgettable evening of live music in the heart of Dublin.",
				location: "Dublin, Ireland",
				venue: "EventSphere Arena, Dublin",
				date: "Saturday, 12 December 2026",
				time: "19:30",
				basePrice: 45,
				image: "../images/music.webp",
				genreImage: "../images/genre-music.webp",
				imageAlt: "Crowd enjoying a live music festival"
			},

			comedy: {
				name: "Cork Comedy Night",
				category: "Comedy",
				description: "Enjoy an evening of laughter with talented Irish comedians.",
				location: "Cork, Ireland",
				venue: "EventSphere Theatre, Cork",
				date: "Friday, 18 December 2026",
				time: "20:00",
				basePrice: 20,
				image: "../images/comedy.webp",
				genreImage: "../images/genre-comedy.webp",
				imageAlt: "Microphone on a comedy stage"
			},

			rugby: {
				name: "Dublin Rugby Experience",
				category: "Sports",
				description: "Experience the excitement and atmosphere of a live rugby match.",
				location: "Dublin, Ireland",
				venue: "EventSphere Stadium, Dublin",
				date: "Sunday, 20 December 2026",
				time: "15:00",
				basePrice: 65,
				image: "../images/rugby.webp",
				genreImage: "../images/genre-sports.webp",
				imageAlt: "Players competing in a rugby match"
			},

			festival: {
				name: "Galway Arts Festival",
				category: "Festival",
				description: "Discover a celebration of art, culture and live performances in Galway.",
				location: "Galway, Ireland",
				venue: "EventSphere Arts Centre, Galway",
				date: "Saturday, 9 January 2027",
				time: "18:30",
				basePrice: 35,
				image: "../images/art.webp",
				genreImage: "../images/genre-festival.webp",
				imageAlt: "Colourful outdoor arts festival"
			},

			theatre: {
				name: "Dublin Theatre Night",
				category: "Theatre",
				description: "Enjoy an evening of exceptional theatre and captivating live performances.",
				location: "Dublin, Ireland",
				venue: "EventSphere Theatre, Dublin",
				date: "Friday, 15 January 2027",
				time: "19:45",
				basePrice: 55,
				image: "../images/theatre.webp",
				genreImage: "../images/genre-theatre.webp",
				imageAlt: "Theatre stage with red curtains"
			},

			acoustic: {
				name: "Limerick Acoustic Sessions",
				category: "Music",
				description: "Discover talented local musicians in an intimate acoustic music setting.",
				location: "Limerick, Ireland",
				venue: "EventSphere Studio, Limerick",
				date: "Saturday, 23 January 2027",
				time: "20:00",
				basePrice: 15,
				image: "../images/acoustic.webp",
				genreImage: "../images/genre-music.webp",
				imageAlt: "Musician playing an acoustic guitar"
			}
		};

		/*
		The Events page passes the selected event through
		the URL, for example: tickets.html?event=comedy.

		JavaScript reads the event key and retrieves the
		matching information from the events object.

		This integration was developed with AI assistance
		and tested with all six events.
		*/

		// =====================================
		// Selected Event
		// =====================================
		const urlParameters = new URLSearchParams(window.location.search);
		const selectedEvent = urlParameters.get("event");

		// Use selected event, or Music as the default
		const currentEvent = events[selectedEvent] || events.music;

		// Temporary variables for the existing booking code
		let currentEventName = currentEvent.name;
		let currentEventLocation = currentEvent.venue;
		let currentEventImage = currentEvent.image;

		console.log("Selected event:", selectedEvent);
		console.log("Current event:", currentEvent.name);

		// Change the big title in Tickets
		const eventTitle = document.querySelector(".event-title");

		if (eventTitle) {
			eventTitle.textContent = currentEvent.name;
		}

		// Change the venue in Tickets
		const eventMeta = document.querySelectorAll(".event-meta > span");

		if (eventMeta.length >= 3) {
			eventMeta[0].innerHTML = '<span aria-hidden="true">📅</span> ' + currentEvent.date;
			eventMeta[1].innerHTML = '<span aria-hidden="true">🕒</span> ' + currentEvent.time;
			eventMeta[2].innerHTML = '<span aria-hidden="true">📍</span> ' + currentEvent.venue;
		}
		
		// Change the event image
		const eventImage = document.querySelector(".event-image");

		if (eventImage) {
			eventImage.src = currentEvent.image;
			eventImage.alt = currentEvent.imageAlt;
		}
		
		// Change the event description
		const eventDescription = document.querySelector(".event-description");

		if (eventDescription) {
			eventDescription.textContent = currentEvent.description;
		}
		
		// =====================================
		// Event Visual
		// =====================================
		const venueEventImage = document.getElementById("venueEventImage");

		if (venueEventImage) {
			venueEventImage.src = currentEvent.genreImage;
			venueEventImage.alt = currentEvent.category + " event genre visual";
		}
		
		const eventCategoryName = document.getElementById("eventCategoryName");

		if (eventCategoryName) {
			eventCategoryName.textContent = currentEvent.category;
		}
		
		// =====================================
		// Your Selection Event Information
		// =====================================
		const detailsEventName = document.getElementById("detailsEventName");
		const detailsEventDate = document.getElementById("detailsEventDate");
		const detailsEventTime = document.getElementById("detailsEventTime");
		const detailsEventVenue = document.getElementById("detailsEventVenue");

		if (detailsEventName) {
			detailsEventName.textContent = currentEvent.name;
		}

		if (detailsEventDate) {
			detailsEventDate.textContent = currentEvent.date;
		}

		if (detailsEventTime) {
			detailsEventTime.textContent = currentEvent.time;
		}

		if (detailsEventVenue) {
			detailsEventVenue.textContent = currentEvent.venue;
		}
		
		// =====================================
		// Review Event Information
		// =====================================
		const reviewEventName = document.getElementById("reviewEventName");
		const reviewEventDate = document.getElementById("reviewEventDate");
		const reviewEventTime = document.getElementById("reviewEventTime");
		const reviewEventVenue = document.getElementById("reviewEventVenue");

		if (reviewEventName) {
			reviewEventName.textContent = currentEvent.name;
		}

		if (reviewEventDate) {
			reviewEventDate.textContent = currentEvent.date;
		}

		if (reviewEventTime) {
			reviewEventTime.textContent = currentEvent.time;
		}

		if (reviewEventVenue) {
			reviewEventVenue.textContent = currentEvent.venue;
		}

		/*
		AI-assisted development

		The ticket prices are calculated using the base
		price supplied by the Events page.

		Standard = base price
		Premium = base price + 15
		VIP = base price + 40

		The resulting prices are stored in data-price,
		which is used by the existing booking calculations.

		See the AI Declaration.
		*/
		
		// =====================================
		// Dynamic Ticket Prices
		// =====================================
		const standardPrice = currentEvent.basePrice;
		const premiumPrice = currentEvent.basePrice + 15;
		const vipPrice = currentEvent.basePrice + 40;

		ticketOptions.forEach(function (ticketOption) {
			const ticketType = ticketOption.dataset.ticketType;
			const priceDisplay = ticketOption.querySelector(".ticket-details strong");

			if (ticketType === "Standard") {
				ticketOption.dataset.price = standardPrice;
				priceDisplay.textContent = "€" + standardPrice.toFixed(2);
			}

			if (ticketType === "Premium") {
				ticketOption.dataset.price = premiumPrice;
				priceDisplay.textContent = "€" + premiumPrice.toFixed(2);
			}

			if (ticketType === "VIP") {
				ticketOption.dataset.price = vipPrice;
				priceDisplay.textContent = "€" + vipPrice.toFixed(2);
			}
		});
		
		// =====================================
		// Confirmation Event Information
		// =====================================
		const confirmedEventName = document.getElementById("confirmedEventName");
		const confirmedEventDate = document.getElementById("confirmedEventDate");
		const confirmedEventTime = document.getElementById("confirmedEventTime");
		const confirmedEventVenue = document.getElementById("confirmedEventVenue");
		if (confirmedEventName) {
			confirmedEventName.textContent = currentEvent.name;
		}

		if (confirmedEventDate) {
			confirmedEventDate.textContent = currentEvent.date;
		}

		if (confirmedEventTime) {
			confirmedEventTime.textContent = currentEvent.time;
		}

		if (confirmedEventVenue) {
			confirmedEventVenue.textContent = currentEvent.venue;
		}
		
		// =====================================
		// More Info Event Information
		// =====================================
		const moreInfoEventName = document.getElementById("moreInfoEventName");
		const moreInfoEventDate = document.getElementById("moreInfoEventDate");
		const moreInfoEventTime = document.getElementById("moreInfoEventTime");
		const moreInfoEventVenue = document.getElementById("moreInfoEventVenue");
		const moreInfoEventDescription = document.getElementById("moreInfoEventDescription");
		if (moreInfoEventName) {
			moreInfoEventName.textContent = currentEvent.name;
		}

		if (moreInfoEventDate) {
			moreInfoEventDate.textContent = currentEvent.date;
		}

		if (moreInfoEventTime) {
			moreInfoEventTime.textContent = currentEvent.time;
		}

		if (moreInfoEventVenue) {
			moreInfoEventVenue.textContent = currentEvent.venue;
		}

		if (moreInfoEventDescription) {
			moreInfoEventDescription.textContent = currentEvent.description;
		}

        // =====================================
        // Constants
        // =====================================
        const maxTickets = 10;
        const bookingFeePerTicket = 2.50;

        // =====================================
        // Ticket Summary Elements
        // =====================================
        const totalTicketsDisplay = document.getElementById("totalTickets");
        const subtotalDisplay = document.getElementById("subtotal");
        const bookingFeeDisplay = document.getElementById("bookingFee");
        const totalPriceDisplay = document.getElementById("totalPrice");
        const continueButton = document.getElementById("continueButton");

        // =====================================
        // Page-Step Elements
        // =====================================
        const ticketSelectionStep = document.getElementById("ticketSelectionStep");
        const bookingDetailsStep = document.getElementById("bookingDetailsStep");
        const backToTicketsButton = document.getElementById("backToTicketsButton");
        const progressSteps = document.querySelectorAll(".progress-step");
		
		// =====================================
		// Review Booking - Step 3 Elements
		// =====================================
		const reviewBookingStep = document.getElementById("reviewBookingStep");
		const backToDetailsButton = document.getElementById("backToDetailsButton");
		const confirmBookingButton = document.getElementById("confirmBookingButton");

		// Review ticket information
		const reviewTicketBreakdown = document.getElementById("reviewTicketBreakdown");
		const reviewTicketCountBadge = document.getElementById("reviewTicketCountBadge");
		const reviewTotalTickets = document.getElementById("reviewTotalTickets");
		const reviewSubtotal = document.getElementById("reviewSubtotal");
		const reviewBookingFee = document.getElementById("reviewBookingFee");
		const reviewTotalPrice = document.getElementById("reviewTotalPrice");

		// Review customer information
		const reviewCustomerName = document.getElementById("reviewCustomerName");
		const reviewCustomerEmail = document.getElementById("reviewCustomerEmail");
		const reviewCustomerPhone = document.getElementById("reviewCustomerPhone");

		// =====================================
		// Booking Confirmed - Step 4 Elements
		// =====================================
		const bookingConfirmedStep = document.getElementById("bookingConfirmedStep");
		const confirmedBookingReference = document.getElementById("confirmedBookingReference");
		const confirmedCustomerName = document.getElementById("confirmedCustomerName");
		const confirmedTicketCount = document.getElementById("confirmedTicketCount");
		const confirmedTotalPrice = document.getElementById("confirmedTotalPrice");
		const confirmedTicketBreakdown = document.getElementById("confirmedTicketBreakdown");
		const generateTicketButton = document.getElementById("generateTicketButton");
		
		// =====================================
		// Facsimile Ticket - Step 5 Elements
		// =====================================
		const facsimileTicketStep = document.getElementById("facsimileTicketStep");
		const generatedTickets = document.getElementById("generatedTickets");
		const printTicketsButton = document.getElementById("printTicketsButton");
		const backToConfirmationButton = document.getElementById("backToConfirmationButton");
		const ticketEmailAddress = document.getElementById("ticketEmailAddress");
			
		// =====================================
		// Booking Details Form Elements
		// =====================================
		const bookingDetailsForm = document.getElementById("bookingDetailsForm");
		const customerName = document.getElementById("customerName");
		const customerEmail = document.getElementById("customerEmail");
		const confirmEmail = document.getElementById("confirmEmail");
		const customerPhone = document.getElementById("customerPhone");
		const reviewBookingButton = document.getElementById("reviewBookingButton");

		// Error-message elements
		const customerNameError = document.getElementById("customerNameError");
		const customerEmailError = document.getElementById("customerEmailError");
		const confirmEmailError = document.getElementById("confirmEmailError");
		const customerPhoneError = document.getElementById("customerPhoneError");

		// Validation patterns adapted from CA1
		const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		const phonePattern = /^\+[0-9\s]{7,20}$/;

        // =====================================
        // Details Summary Elements
        // =====================================
        const detailsTicketBreakdown = document.getElementById("detailsTicketBreakdown");
        const detailsTotalTickets = document.getElementById("detailsTotalTickets");
        const detailsSubtotal = document.getElementById("detailsSubtotal");
        const detailsBookingFee = document.getElementById("detailsBookingFee");
        const detailsTotalPrice = document.getElementById("detailsTotalPrice");

        // =====================================
        // Order State
        // =====================================
        let currentTotalTickets = 0;
        let currentSubtotal = 0;
        let currentBookingFee = 0;
        let currentTotalPrice = 0;
		
		// The reference is created only once when the booking is confirmed.
		let currentBookingReference = "";

        // =====================================
        // Currency Formatting
        // =====================================
        function formatCurrency(amount) {
            return "€" + amount.toFixed(2);
        }
		
		// =====================================
		// Generate Demonstration Reference
		// =====================================
		function generateBookingReference() {
			const randomNumber = Math.floor(100000 + Math.random() * 900000);
			return "ES-2026-" + randomNumber;
		}

        // =====================================
        // Update Order Summary
        // =====================================
        function updateOrderSummary() {
            let totalTickets = 0;
            let subtotal = 0;
            ticketOptions.forEach(
                function (ticketOption) {
                    const ticketPrice = Number(ticketOption.dataset.price);
                    const quantityDisplay = ticketOption.querySelector(".quantity-value");
                    const quantity = Number(quantityDisplay.textContent);
                    totalTickets = totalTickets + quantity;
                    subtotal = subtotal + (ticketPrice * quantity);
                }
            );
            const bookingFee = totalTickets * bookingFeePerTicket;
            const totalPrice = subtotal + bookingFee;

            // Store current order totals.
            currentTotalTickets = totalTickets;
            currentSubtotal = subtotal;
            currentBookingFee = bookingFee;
            currentTotalPrice = totalPrice;

            // Update Step 1 summary.
            totalTicketsDisplay.textContent = totalTickets;
            subtotalDisplay.textContent = formatCurrency(subtotal);
            bookingFeeDisplay.textContent = formatCurrency(bookingFee);
            totalPriceDisplay.textContent = formatCurrency(totalPrice);

            // Enable Continue only when at least one ticket has been selected.
            continueButton.disabled = totalTickets === 0;
        }

        // =====================================
        // Update Details Summary
        // =====================================
        function updateDetailsSummary() {
            detailsTicketBreakdown.innerHTML = "";
            ticketOptions.forEach(function (ticketOption) {
                    const ticketType = ticketOption.dataset.ticketType;
                    const ticketPrice = Number(ticketOption.dataset.price);
                    const quantity = Number(ticketOption.querySelector(".quantity-value").textContent);

                    // Only show ticket types that have been selected.
                    if (quantity > 0) {
                        const ticketTotal = ticketPrice * quantity;
                        const ticketRow = document.createElement("div");
                        ticketRow.className = "details-ticket-row";
                        ticketRow.innerHTML = "<span>" + ticketType + " × " + quantity + "</span>" + "<strong>" + formatCurrency(ticketTotal) + "</strong>";
                        detailsTicketBreakdown.appendChild(ticketRow);
                    }
                }
            );

            detailsTotalTickets.textContent = currentTotalTickets;
            detailsSubtotal.textContent = formatCurrency(currentSubtotal);
            detailsBookingFee.textContent = formatCurrency(currentBookingFee);
            detailsTotalPrice.textContent = formatCurrency(currentTotalPrice);
        }
		
		// =====================================
		// Update Review Booking Screen
		// =====================================
		function updateReviewSummary() {

			// Clear any old ticket rows.
			reviewTicketBreakdown.innerHTML = "";

			// Create the selected ticket rows.
			ticketOptions.forEach(
				function (ticketOption) {
					const ticketType = ticketOption.dataset.ticketType;
					const ticketPrice = Number(ticketOption.dataset.price);
					const quantity = Number(ticketOption.querySelector(".quantity-value").textContent);

					if (quantity > 0) {
						const ticketTotal = ticketPrice * quantity;
						const ticketRow = document.createElement("div");
						ticketRow.className = "review-ticket-row";
						const ticketInformation = document.createElement("div");
						ticketInformation.className = "review-ticket-information";
						const ticketHeading = document.createElement("h4");
						ticketHeading.textContent = ticketType + " Admission";
						const ticketCalculation = document.createElement("p");
						ticketCalculation.textContent = quantity + " × " + formatCurrency(ticketPrice);
						const ticketTotalDisplay = document.createElement("span");
						ticketTotalDisplay.className = "review-ticket-price";
						ticketTotalDisplay.textContent = formatCurrency(ticketTotal);
						ticketInformation.appendChild(ticketHeading);
						ticketInformation.appendChild(ticketCalculation);
						ticketRow.appendChild(ticketInformation);
						ticketRow.appendChild(ticketTotalDisplay);
						reviewTicketBreakdown.appendChild(ticketRow);
					}
				}
			);

			// Update order totals.
			reviewTotalTickets.textContent = currentTotalTickets;
			reviewSubtotal.textContent = formatCurrency(currentSubtotal);
			reviewBookingFee.textContent = formatCurrency(currentBookingFee);
			reviewTotalPrice.textContent = formatCurrency(currentTotalPrice);

			// Update ticket-count badge.
			if (currentTotalTickets === 1) {
				reviewTicketCountBadge.textContent = "1 ticket";
			} else {
				reviewTicketCountBadge.textContent = currentTotalTickets + " tickets";
			}

			// Update customer details.
			reviewCustomerName.textContent = customerName.value.trim();
			reviewCustomerEmail.textContent = customerEmail.value.trim();
			const phoneValue = customerPhone.value.trim();

			if (phoneValue) {
				reviewCustomerPhone.textContent = phoneValue;
			} else {
				reviewCustomerPhone.textContent = "Not provided";
			}
		}
		
		// =====================================
		// Update Booking Confirmation
		// =====================================
		function updateConfirmationSummary() {

			// Generate the reference only once.
			if (!currentBookingReference) {
				currentBookingReference = generateBookingReference();
			}
			confirmedBookingReference.textContent = currentBookingReference;
			confirmedCustomerName.textContent = customerName.value.trim();
			confirmedTicketCount.textContent = currentTotalTickets;
			confirmedTotalPrice.textContent = formatCurrency(currentTotalPrice);

			// Clear previous ticket rows.
			confirmedTicketBreakdown.innerHTML = "";

			// Build confirmed ticket rows.
			ticketOptions.forEach(
				function (ticketOption) {
					const ticketType = ticketOption.dataset.ticketType;
					const ticketPrice = Number(ticketOption.dataset.price);
					const quantity = Number(ticketOption.querySelector(".quantity-value").textContent);

					if (quantity > 0) {
						const ticketTotal = ticketPrice * quantity;
						const ticketRow = document.createElement("div");
						ticketRow.className = "confirmed-ticket-row";
						const ticketDescription = document.createElement("span");
						ticketDescription.textContent = ticketType + " × " + quantity;
						const ticketPriceDisplay = document.createElement("strong");
						ticketPriceDisplay.textContent = formatCurrency(ticketTotal);
						ticketRow.appendChild(ticketDescription);
						ticketRow.appendChild(ticketPriceDisplay);
						confirmedTicketBreakdown.appendChild(ticketRow);
					}
				}
			);
		}
		
		// =====================================
		// Create Ticket Information Item
		// =====================================
		function createTicketInformationItem(label, value) {
			const item = document.createElement("div");
			item.className = "ticket-information-item";
			const itemLabel = document.createElement("span");
			itemLabel.textContent = label;
			const itemValue = document.createElement("strong");
			itemValue.textContent = value;
			item.appendChild(itemLabel);
			item.appendChild(itemValue);
			return item;
		}

		/*
		AI-assisted code

		Microsoft Copilot assisted with the implementation
		of the facsimile ticket-generation functionality.

		This function creates individual demonstration tickets
		using JavaScript DOM manipulation.

		The resulting tickets include event details, ticket
		type, price, customer name and booking reference.

		The functionality was integrated, modified and tested
		during development.

		See the AI Declaration.
		*/
		
		// =====================================
		// Generate Individual Facsimile Tickets
		// =====================================
		function generateFacsimileTickets() {

			// Remove any tickets generated earlier.
			generatedTickets.innerHTML = "";

			// Keeps track of the overall ticket number.
			let ticketPosition = 0;

			// Check each ticket type: Standard, Premium and VIP.
			ticketOptions.forEach(
				function (ticketOption) {
					const ticketType = ticketOption.dataset.ticketType;
					const ticketPrice = Number(ticketOption.dataset.price);
					const quantity = Number(ticketOption.querySelector(".quantity-value").textContent);

					// Create one ticket for every admission selected.
					for (let ticketNumber = 1; ticketNumber <= quantity; ticketNumber++) {
						ticketPosition++;

						// Example: ES-2026-123456-01
						const ticketId = currentBookingReference + "-" + String(ticketPosition).padStart(2, "0");

						// =================================
						// Create Ticket
						// =================================
						const ticket = document.createElement("article");
						ticket.className = "facsimile-ticket";
						ticket.setAttribute("aria-label", ticketType + " facsimile ticket for " + currentEventName);

						// =================================
						// Main Ticket Section
						// =================================
						const mainContent = document.createElement("div");
						mainContent.className = "ticket-main-content";

						// =================================
						// Logo and Ticket Position
						// =================================
						const brandRow = document.createElement("div");
						brandRow.className = "ticket-brand-row";
						const logo = document.createElement("img");
						logo.src = "../images/logo.webp";
						logo.alt = "EventSphere ticketing platform logo";
						logo.className = "ticket-logo";
						const positionDisplay = document.createElement("span");
						positionDisplay.className = "ticket-position";
						positionDisplay.textContent = "Ticket " + ticketPosition + " of " + currentTotalTickets;
						brandRow.appendChild(logo);
						brandRow.appendChild(positionDisplay);

						// =================================
						// Event Name
						// =================================
						const eventLabel = document.createElement("p");
						eventLabel.className = "ticket-event-label";
						eventLabel.textContent = "EVENT";
						const eventName = document.createElement("h3");
						eventName.className = "ticket-event-name";
						eventName.textContent = currentEventName;

						// =================================
						// Event Information
						// =================================
						const informationGrid = document.createElement("div");
						informationGrid.className = "ticket-information-grid";
						informationGrid.appendChild(createTicketInformationItem("Date", currentEvent.date));
						informationGrid.appendChild(createTicketInformationItem("Time", currentEvent.time));
						informationGrid.appendChild(createTicketInformationItem("Venue", currentEvent.venue));

						// =================================
						// Ticket Holder and Reference
						// =================================
						const holderRow = document.createElement("div");
						holderRow.className = "ticket-holder-row";
						holderRow.appendChild(createTicketInformationItem("Ticket holder", customerName.value.trim()));
						holderRow.appendChild(createTicketInformationItem("Booking reference", currentBookingReference));

						// Assemble main section.
						mainContent.appendChild(brandRow);
						mainContent.appendChild(eventLabel);
						mainContent.appendChild(eventName);
						mainContent.appendChild(informationGrid);
						mainContent.appendChild(holderRow);

						// =================================
						// Ticket Stub
						// =================================
						const stub = document.createElement("div");
						stub.className = "ticket-stub";
						const stubTop = document.createElement("div");
						const facsimileLabel = document.createElement("div");
						facsimileLabel.className = "facsimile-label";
						facsimileLabel.textContent = "FACSIMILE TICKET";
						const ticketTypeDisplay = document.createElement("div");
						ticketTypeDisplay.className = "ticket-type-name";
						ticketTypeDisplay.textContent = ticketType + " Admission";
						const ticketPriceDisplay = document.createElement("div");
						ticketPriceDisplay.className = "ticket-price";
						ticketPriceDisplay.textContent = formatCurrency(ticketPrice);
						stubTop.appendChild(facsimileLabel);
						stubTop.appendChild(ticketTypeDisplay);
						stubTop.appendChild(ticketPriceDisplay);

						// =================================
						// Decorative Barcode and Ticket ID
						// =================================
						const stubBottom = document.createElement("div");
						const barcode = document.createElement("div");
						barcode.className = "ticket-barcode";

						// Decorative only. Screen readers can ignore it.
						barcode.setAttribute("aria-hidden", "true");
						const ticketIdDisplay = document.createElement("div");
						ticketIdDisplay.className = "ticket-id";
						ticketIdDisplay.textContent = ticketId;

						// =================================
						// Facsimile Warning
						// =================================
						const facsimileStamp = document.createElement("div");
						facsimileStamp.className = "ticket-facsimile-stamp";
						facsimileStamp.textContent = "NOT VALID FOR ADMISSION";
						stubBottom.appendChild(barcode);
						stubBottom.appendChild(ticketIdDisplay);
						stubBottom.appendChild(facsimileStamp);
						stub.appendChild(stubTop);
						stub.appendChild(stubBottom);

						// =================================
						// Complete the Ticket
						// =================================
						ticket.appendChild(mainContent);
						ticket.appendChild(stub);
						generatedTickets.appendChild(ticket);
					}
				}
			);
		}

        // =====================================
        // Update Progress Indicator
        // =====================================
        function setActiveStep(activeStepNumber) {
            progressSteps.forEach(function (step) {
                    const stepNumber = Number(step.dataset.step);
                    const numberCircle = step.querySelector(".step-number");
                    step.classList.remove("active", "completed");

                    if (stepNumber < activeStepNumber) {
                        step.classList.add("completed");
                        numberCircle.textContent = "✓";
                    } else {
                        numberCircle.textContent = stepNumber;
                    }

                    if (stepNumber === activeStepNumber) {
                        step.classList.add("active");
                    }
                }
            );
        }
		
		// =====================================
		// Clear One Field Error
		// =====================================
		function clearFieldError(inputElement, errorElement) {
			inputElement.classList.remove("field-error");
			errorElement.textContent = "";
		}

		// =====================================
		// Display One Field Error
		// =====================================
		function showFieldError(inputElement, errorElement, errorMessage) {
			inputElement.classList.remove("field-valid");
			inputElement.classList.add("field-error");
			errorElement.textContent = errorMessage;
		}

		// =====================================
		// Display Valid Field
		// =====================================
		function showFieldValid(inputElement, errorElement) {
			inputElement.classList.remove("field-error");
			inputElement.classList.add("field-valid");
			errorElement.textContent = "";
		}

		// =====================================
		// Check Whether All Details Are Valid
		// =====================================
		function bookingDetailsAreValid() {
			const nameValue = customerName.value.trim();
			const emailValue = customerEmail.value.trim();
			const confirmEmailValue = confirmEmail.value.trim();
			const phoneValue = customerPhone.value.trim();
			const nameIsValid = nameValue !== "";
			const emailIsValid = emailValue !== "" && emailPattern.test(emailValue);
			const confirmEmailIsValid = confirmEmailValue !== "" && confirmEmailValue === emailValue;

			// Phone is optional. It only needs validation when the user enters one.
			const phoneIsValid = phoneValue === "" || phonePattern.test(phoneValue);
			return (
				nameIsValid &&
				emailIsValid &&
				confirmEmailIsValid &&
				phoneIsValid
			);
		}

		// =====================================
		// Enable or Disable Review Button
		// =====================================
		function updateReviewButton() {
			reviewBookingButton.disabled = !bookingDetailsAreValid();
		}

		// =====================================
		// Validate Full Name
		// =====================================
		function validateCustomerName() {
			const nameValue = customerName.value.trim();
			clearFieldError(customerName, customerNameError);
			if (!nameValue) {
				showFieldError(customerName, customerNameError, "Please enter your full name.");
				return false;
			}
			showFieldValid(customerName, customerNameError);
			return true;
		}

		// =====================================
		// Validate Email
		// =====================================
		function validateCustomerEmail() {
			const emailValue = customerEmail.value.trim();
			clearFieldError(customerEmail, customerEmailError);
			if (!emailValue) {
				showFieldError(customerEmail, customerEmailError, "Please enter your email address.");
				return false;
			}
			if (!emailPattern.test(emailValue)) {
				showFieldError(customerEmail, customerEmailError, "Please enter a valid email address.");
				return false;
			}
			showFieldValid(customerEmail, customerEmailError);

			// The confirmation may have become invalid if the first email changed.
			if (confirmEmail.value.trim() !== "") {
				validateConfirmEmail();
			}
			return true;
		}

		// =====================================
		// Validate Confirm Email
		// =====================================
		function validateConfirmEmail() {
			const emailValue = customerEmail.value.trim();
			const confirmEmailValue = confirmEmail.value.trim();
			clearFieldError(confirmEmail, confirmEmailError);

			// Confirm email is required.
			if (!confirmEmailValue) {
				showFieldError(confirmEmail, confirmEmailError, "Please confirm your email address.");
				return false;
			}

			// The original email must itself be a valid email address.
			if (!emailPattern.test(emailValue)) {
				showFieldError(confirmEmail, confirmEmailError, "Please enter a valid email address above first.");
				return false;
			}

			// Both valid email values must match.
			if (confirmEmailValue !== emailValue) {
				showFieldError(confirmEmail, confirmEmailError, "Email addresses do not match.");
				return false;
			}
			showFieldValid(confirmEmail, confirmEmailError);
			return true;
		}

		// =====================================
		// Validate Optional Phone
		// =====================================
		function validateCustomerPhone() {
			const phoneValue = customerPhone.value.trim();
			clearFieldError(customerPhone, customerPhoneError);

			// An empty phone number is allowed.
			if (!phoneValue) {
				customerPhone.classList.remove("field-valid");
				return true;
			}
			if (!phonePattern.test(phoneValue)) {
				showFieldError(customerPhone, customerPhoneError, "Please enter a valid phone number beginning with +.");
				return false;
			}
			showFieldValid(customerPhone, customerPhoneError);
			return true;
		}

		// =====================================
		// Validate Entire Booking Form
		// =====================================
		function validateBookingDetails() {
			let hasErrors = false;
			if (!validateCustomerName()) {
				hasErrors = true;
			}
			if (!validateCustomerEmail()) {
				hasErrors = true;
			}
			if (!validateConfirmEmail()) {
				hasErrors = true;
			}
			if (!validateCustomerPhone()) {
				hasErrors = true;
			}
			updateReviewButton();
			return !hasErrors;
		}

        // =====================================
        // Quantity Controls
        // =====================================
        ticketOptions.forEach(function (ticketOption) {
                const increaseButton = ticketOption.querySelector(".increase-button");
                const decreaseButton = ticketOption.querySelector(".decrease-button");
                const quantityDisplay = ticketOption.querySelector(".quantity-value");

                // Increase ticket quantity.
                increaseButton.addEventListener("click", function () {
                        let quantity = Number(quantityDisplay.textContent);
                        if (quantity < maxTickets) {
                            quantity++;
                            quantityDisplay.textContent = quantity;
                            updateOrderSummary();
                        }
                    }
                );

                // Decrease ticket quantity.
                decreaseButton.addEventListener("click", function () {
                        let quantity = Number(quantityDisplay.textContent);
                        if (quantity > 0) {
                            quantity--;
                            quantityDisplay.textContent = quantity;
                            updateOrderSummary();
                        }
                    }
                );
            }
        );

        // =====================================
        // Continue to Step 2
        // =====================================
        continueButton.addEventListener("click", function () {
                if (currentTotalTickets === 0) {
                    return;
                }
                updateDetailsSummary();
                ticketSelectionStep.classList.add("d-none");
                bookingDetailsStep.classList.remove("d-none");
                setActiveStep(2);
                window.scrollTo({top: 0, behavior: "smooth"});
            }
        );

        // =====================================
        // Return to Step 1
        // =====================================
        backToTicketsButton.addEventListener("click", function () {
                bookingDetailsStep.classList.add("d-none");
                ticketSelectionStep.classList.remove("d-none");
                setActiveStep(1);
                window.scrollTo({top: 0, behavior: "smooth"});
            }
        );
		
		// =====================================
		// Booking Form Validation Events
		// =====================================

		// Remove the error while the user corrects the full name.
		customerName.addEventListener("input", function () {
				clearFieldError(customerName, customerNameError);
				customerName.classList.remove("field-valid");
				updateReviewButton();
			}
		);

		// Validate when the user leaves the field.
		customerName.addEventListener("blur", function () {
				validateCustomerName();
				updateReviewButton();
			}
		);

		// Email events.
		customerEmail.addEventListener("input", function () {
				clearFieldError(customerEmail, customerEmailError);
				customerEmail.classList.remove("field-valid");
				confirmEmail.classList.remove("field-valid");
				updateReviewButton();
			}
		);

		customerEmail.addEventListener("blur", function () {
				validateCustomerEmail();
				updateReviewButton();
			}
		);

		// Confirm-email events.
		confirmEmail.addEventListener("input", function () {
				clearFieldError(confirmEmail, confirmEmailError);
				confirmEmail.classList.remove("field-valid");
				updateReviewButton();
			}
		);

		confirmEmail.addEventListener("blur", function () {
				validateConfirmEmail();
				updateReviewButton();
			}
		);

		// Phone events.
		customerPhone.addEventListener("input", function () {
				clearFieldError(customerPhone, customerPhoneError);
				customerPhone.classList.remove("field-valid");
				updateReviewButton();
			}
		);

		customerPhone.addEventListener("blur", function () {
				validateCustomerPhone();
				updateReviewButton();
			}
		);

		// Keep the form from performing a normal browser submission.
		bookingDetailsForm.addEventListener("submit", function (event) {
				event.preventDefault();
				validateBookingDetails();
			}
		);

		// =====================================
		// Continue to Step 3
		// =====================================
		reviewBookingButton.addEventListener("click", function () {

				// Recheck all details before moving.
				if (!validateBookingDetails()) {
					return;
				}

				// Build the review screen.
				updateReviewSummary();

				// Hide Step 2.
				bookingDetailsStep.classList.add("d-none");

				// Show Step 3.
				reviewBookingStep.classList.remove("d-none");

				// Update progress.
				setActiveStep(3);

				// Return to the top of the page.
				window.scrollTo({top: 0, behavior: "smooth"});
			}
		);
		
		// =====================================
		// Return to Step 2
		// =====================================
		backToDetailsButton.addEventListener("click", function () {

				// Hide Step 3.
				reviewBookingStep.classList.add("d-none");

				// Show Step 2.
				bookingDetailsStep.classList.remove("d-none");

				// Update progress.
				setActiveStep(2);

				// Return to the top.
				window.scrollTo({top: 0, behavior: "smooth"});
			}
		);
		
		// =====================================
		// Confirm Booking - Move to Step 4
		// =====================================
		confirmBookingButton.addEventListener("click", function () {
				
				// Recheck the booking details before creating the confirmation.
				if (!validateBookingDetails()) {
					reviewBookingStep.classList.add("d-none");
					bookingDetailsStep.classList.remove("d-none");
					setActiveStep(2);
					return;
				}

				// Build Step 4 information.
				updateConfirmationSummary();

				// Hide Step 3.
				reviewBookingStep.classList.add("d-none");

				// Show Step 4.
				bookingConfirmedStep.classList.remove("d-none");

				// Update progress indicator.
				setActiveStep(4);

				// Return to top of page.
				window.scrollTo({top: 0, behavior: "smooth"});
			}
		);
		
		// =====================================
		// Generate Tickets - Move to Step 5
		// =====================================
		generateTicketButton.addEventListener("click", function () {

				// Generate the individual facsimile tickets.
				generateFacsimileTickets();
				
				// =====================================
				// Simulated Email Confirmation
				// =====================================
				// Display the validated email address entered during Step 2.
				//
				// This only simulates an email being sent.
				// EventSphere does not actually send email.
				ticketEmailAddress.textContent = customerEmail.value.trim();

				// Hide Step 4.
				bookingConfirmedStep.classList.add("d-none");

				// Show Step 5.
				facsimileTicketStep.classList.remove("d-none");

				// Update progress indicator.
				setActiveStep(5);

				// Return to top of page.
				window.scrollTo({top: 0, behavior: "smooth"});
			}
		);

		// =====================================
		// Return to Confirmation - Step 4
		// =====================================
		backToConfirmationButton.addEventListener("click", function () {

				// Hide Step 5.
				facsimileTicketStep.classList.add("d-none");

				// Show Step 4.
				bookingConfirmedStep.classList.remove("d-none");

				// Return progress to Step 4.
				setActiveStep(4);
				window.scrollTo({top: 0, behavior: "smooth"});
			}
		);

		// =====================================
		// Print Facsimile Tickets
		// =====================================
		printTicketsButton.addEventListener("click", function () {
				window.print();
			}
		);

        // =====================================
        // Initial State
        // =====================================
        updateOrderSummary();
        setActiveStep(1);
		updateReviewButton();
		console.log("EventSphere shared JavaScript loaded.");
    }
);