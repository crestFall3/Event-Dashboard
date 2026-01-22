/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import "../pages/events.css";
import Modal from "./Modal";

/**
 * EventModal Component
 * 
 * A modal dialog for creating and editing event entries in the Event Management Dashboard.
 * Displays a form with fields for event name, date, tickets sold, and status.
 * 
 * @component
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Controls whether the modal is visible
 * @param {Function} props.onClose - Callback function to close the modal
 * @param {Function} props.onSave - Callback function invoked with formData when form is submitted
 * @param {Object} [props.initialData] - Pre-populated form data for editing existing events
 * @param {string} [props.initialData.name] - Event name
 * @param {string} [props.initialData.date] - Event date in YYYY-MM-DD format
 * @param {number} [props.initialData.ticketsSold] - Number of tickets sold
 * @param {string} [props.initialData.status] - Event status ('Active' or 'Inactive')
 * 
 * @returns {JSX.Element|null} Modal overlay with event form, or null if not open
 * 
 * @example
 * <EventModal 
 *   isOpen={true}
 *   onClose={() => setIsOpen(false)}
 *   onSave={(data) => handleSaveEvent(data)}
 *   initialData={eventToEdit}
 * />
 */
export default function EventModal({
    isOpen,
    onClose,
    onSave,
    initialData,
}) {
    if (!isOpen) return null;

    // create a state with initial data with empty values. What does || mean again?
    const [formData, setFormData] = useState(
        initialData || {
            name: "",
            date: "",
            ticketsSold: 0,
            status: "Active",
        });

    // handleChange targets the name and value attributes of a line, make a new object that updates the key that matches the "name"
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(formData);
        onClose();
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h2>{initialData ? "Edit Event" : "Add New Event"}</h2>

            <form onSubmit={handleSubmit}>
                <input type="text"
                    name="name"
                    placeholder="Event name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
                <input type="number"
                    name="ticketsSold"
                    placeholder="Tickets Sold"
                    value={formData.ticketsSold}
                    onChange={handleChange}
                    required
                />

                <select name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option>Active</option>
                    <option>Inactive</option>
                </select>

                <div className="modal-actions">
                    <button type="submit">Save</button>
                    <button onClick={onClose}>Cancel</button>
                </div>
            </form>
        </Modal>
    );
}