// API URL

const API_URL = "https://jsonplaceholder.typicode.com/users";


// Get HTML elements

const nameInput = document.getElementById("name");

const phoneInput = document.getElementById("phone");

const addContactBtn = document.getElementById("addContact");

const contactList = document.getElementById("contactList");

const contactCount = document.getElementById("contactCount");

const searchInput = document.getElementById("search");


// Store contacts

let contacts = [];


// Store edit contact ID

let editingContactId = null;


// ==========================================
// FETCH CONTACTS
// ==========================================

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


// ==========================================
// DISPLAY CONTACTS
// ==========================================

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

                <p>✉️ ${contact.email || "No email"}</p>

            </div>

            <div class="contact-actions">

                <button
                    class="edit-btn"
                    onclick="editContact(${contact.id})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteContact(${contact.id})">

                    Delete

                </button>

            </div>

        `;


        contactList.appendChild(card);

    });

}


// ==========================================
// ADD CONTACT
// ==========================================

addContactBtn.addEventListener("click", async function () {

    const name = nameInput.value.trim();

    const phone = phoneInput.value.trim();


    if (name === "" || phone === "") {

        alert("Please enter name and phone number.");

        return;

    }


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name: name,

                phone: phone

            })

        });


        if (!response.ok) {

            throw new Error("Failed to add contact");

        }


        const newContact = await response.json();


        // Add contact to local array

        newContact.id = Date.now();

        contacts.unshift(newContact);


        displayContacts(contacts);


        // Clear inputs

        nameInput.value = "";

        phoneInput.value = "";


        alert("Contact added successfully!");

    } catch (error) {

        alert("Unable to add contact.");

        console.error(error);

    }

});


// ==========================================
// EDIT CONTACT
// ==========================================

function editContact(id) {

    const contact = contacts.find(function (item) {

        return item.id === id;

    });


    if (!contact) {

        return;

    }


    nameInput.value = contact.name;

    phoneInput.value = contact.phone;


    editingContactId = id;


    addContactBtn.textContent = "Update Contact";

}



// UPDATE CONTACT


addContactBtn.addEventListener("click", async function () {

    const name = nameInput.value.trim();

    const phone = phoneInput.value.trim();


    if (name === "" || phone === "") {

        alert("Please enter name and phone number.");

        return;

    }


    // UPDATE

    if (editingContactId !== null) {

        try {

            const response = await fetch(
                `${API_URL}/${editingContactId}`,
                {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        phone: phone
                    })

                }
            );


            if (!response.ok) {

                throw new Error("Update failed");

            }


            contacts = contacts.map(function (contact) {

                if (contact.id === editingContactId) {

                    return {
                        ...contact,
                        name: name,
                        phone: phone
                    };

                }

                return contact;

            });


            displayContacts(contacts);


            nameInput.value = "";

            phoneInput.value = "";

            editingContactId = null;

            addContactBtn.textContent = "Add Contact";


            alert("Contact updated successfully!");


        } catch (error) {

            alert("Unable to update contact.");

            console.error(error);

        }


        return;

    }


    // ADD

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,

                phone: phone

            })

        });


        if (!response.ok) {

            throw new Error("Add failed");

        }


        const newContact = await response.json();


        newContact.id = Date.now();

        contacts.unshift(newContact);


        displayContacts(contacts);


        nameInput.value = "";

        phoneInput.value = "";


        alert("Contact added successfully!");


    } catch (error) {

        alert("Unable to add contact.");

        console.error(error);

    }

});

// DELETE CONTACT


async function deleteContact(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this contact?"
    );


    if (!confirmDelete) {

        return;

    }


    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {

                method: "DELETE"

            }
        );


        if (!response.ok) {

            throw new Error("Failed to delete contact");

        }


        // Remove from local array

        contacts = contacts.filter(function (contact) {

            return contact.id !== id;

        });


        displayContacts(contacts);


        alert("Contact deleted successfully!");

    } catch (error) {

        alert("Unable to delete contact.");

        console.error(error);

    }

}


// ==========================================

searchInput.addEventListener("input", function () {

    const searchValue =
        searchInput.value.toLowerCase();


    const filteredContacts = contacts.filter(
        function (contact) {

            return (

                contact.name
                    .toLowerCase()
                    .includes(searchValue)

                ||

                contact.phone
                    .toLowerCase()
                    .includes(searchValue)

            );

        }
    );


    displayContacts(filteredContacts);

});



fetchContacts();