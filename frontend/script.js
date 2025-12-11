const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts-list');
const searchInput = document.getElementById('search');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

let editingContactId = null;

// Event Listeners
contactForm.addEventListener('submit', handleFormSubmit);
cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', handleSearch);

// Initialize
document.addEventListener('DOMContentLoaded', loadContacts);

// Load all contacts
async function loadContacts() {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`);
        const contacts = await response.json();
        renderContacts(contacts);
    } catch (error) {
        showNotification('Error loading contacts', 'error');
        console.error('Error loading contacts:', error);
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const contactData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value
    };
    
    try {
        if (editingContactId) {
            // Update existing contact
            const response = await fetch(`${API_BASE_URL}/contacts/${editingContactId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contactData)
            });
            
            if (response.ok) {
                showNotification('Contact updated successfully', 'success');
                resetForm();
                loadContacts();
            } else {
                throw new Error('Failed to update contact');
            }
        } else {
            // Create new contact
            const response = await fetch(`${API_BASE_URL}/contacts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contactData)
            });
            
            if (response.ok) {
                showNotification('Contact added successfully', 'success');
                resetForm();
                loadContacts();
            } else {
                throw new Error('Failed to add contact');
            }
        }
    } catch (error) {
        showNotification(`Error: ${error.message}`, 'error');
        console.error('Error saving contact:', error);
    }
}

// Edit contact
function editContact(id) {
    fetch(`${API_BASE_URL}/contacts/${id}`)
        .then(response => response.json())
        .then(contact => {
            document.getElementById('contact-id').value = contact._id;
            document.getElementById('name').value = contact.name;
            document.getElementById('email').value = contact.email;
            document.getElementById('phone').value = contact.phone;
            document.getElementById('address').value = contact.address || '';
            
            editingContactId = contact._id;
            formTitle.textContent = 'Edit Contact';
            submitBtn.textContent = 'Update Contact';
        })
        .catch(error => {
            showNotification('Error loading contact for edit', 'error');
            console.error('Error loading contact:', error);
        });
}

// Delete contact
async function deleteContact(id) {
    if (!confirm('Are you sure you want to delete this contact?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Contact deleted successfully', 'success');
            loadContacts();
        } else {
            throw new Error('Failed to delete contact');
        }
    } catch (error) {
        showNotification(`Error: ${error.message}`, 'error');
        console.error('Error deleting contact:', error);
    }
}

// Reset form
function resetForm() {
    contactForm.reset();
    editingContactId = null;
    formTitle.textContent = 'Add New Contact';
    submitBtn.textContent = 'Add Contact';
}

// Render contacts
function renderContacts(contacts) {
    if (contacts.length === 0) {
        contactsList.innerHTML = '<p>No contacts found.</p>';
        return;
    }
    
    contactsList.innerHTML = contacts.map(contact => `
        <div class="contact-card">
            <h3>${contact.name}</h3>
            <div class="contact-info">
                <p><strong>Email:</strong> ${contact.email}</p>
                <p><strong>Phone:</strong> ${contact.phone}</p>
                <p><strong>Address:</strong> ${contact.address || 'N/A'}</p>
                <p><strong>Created:</strong> ${new Date(contact.createdAt).toLocaleDateString()}</p>
            </div>
            <div class="contact-actions">
                <button class="edit-btn" onclick="editContact('${contact._id}')">Edit</button>
                <button class="delete-btn" onclick="deleteContact('${contact._id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

// Handle search
async function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        loadContacts();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`);
        const contacts = await response.json();
        
        const filteredContacts = contacts.filter(contact => 
            contact.name.toLowerCase().includes(searchTerm) ||
            contact.email.toLowerCase().includes(searchTerm) ||
            contact.phone.includes(searchTerm) ||
            (contact.address && contact.address.toLowerCase().includes(searchTerm))
        );
        
        renderContacts(filteredContacts);
    } catch (error) {
        showNotification('Error searching contacts', 'error');
        console.error('Error searching contacts:', error);
    }
}

// Show notification
function showNotification(message, type) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type} show`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}