// JSONPlaceholder API
const API_URL = "https://jsonplaceholder.typicode.com/users";


// Get HTML elements

const contactList = document.getElementById("contactList");

const contactCount = document.getElementById("contactCount");

const searchInput = document.getElementById("search");


// Store contacts

let contacts = [];


// Fetch contacts from API

async function fetchContacts() {

    try {

        contactList.innerHTML = `
            <p class="empty-message">
                Loading contacts...
            </p>
        `;

        const response = await fetch(API_URL);

        if (!response.ok) {

            throw new Error("Failed to fetch contacts");

        }

        contacts = await response.json();

        displayContacts(contacts);

    } catch (error) {

        contactList.innerHTML = `
            <p class="empty-message">
                Unable to load contacts.
            </p>
        `;

        console.error(error);

    }

}


// Display contacts

function displayContacts(data) {

    contactList.innerHTML = "";

    contactCount.textContent = `${data.length} Contacts`;


    if (data.length === 0) {

        contactList.innerHTML = `
            <p class="empty-message">
                No contacts found.
            </p>
        `;

        return;

    }


    data.forEach(function (contact) {

        const card = document.createElement("div");

        card.className = "contact-card";


        card.innerHTML = `

            <div class="contact-info">

                <h3>${contact.name}</h3>

                <p>📞 ${contact.phone}</p>

                <p>✉️ ${contact.email}</p>

            </div>

            <div class="contact-actions">

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;


        contactList.appendChild(card);

    });

}


// Search contacts

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();


    const filteredContacts = contacts.filter(function (contact) {

        return (
            contact.name.toLowerCase().includes(searchValue) ||
            contact.phone.toLowerCase().includes(searchValue)
        );

    });


    displayContacts(filteredContacts);

});


// Load contacts when page opens

fetchContacts();