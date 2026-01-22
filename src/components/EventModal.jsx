/* eslint-disable react-hooks/rules-of-hooks */
import { useState, useEffect } from "react";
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

    const [formData, setFormData] = useState({
        name: "",
        date: "",
        ticketsSold: "",
        status: "Active",
    });

    // SYNC STATE: This runs whenever initialData changes
    // If initialData exists, we fill the form. If not, we reset it.
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: "",
                date: "",
                ticketsSold: "",
                status: "Active",
            });
        }
    }, [initialData, isOpen]);

    // handleChange targets the name and value attributes of a line, make a new object that updates the key that matches the "name"
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value })
    };

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(formData);
        onSave({
            ...formData,
            ticketsSold: Number(formData.ticketsSold)
        })
        onClose();
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose} className="event-modal">
            <h2 className="event-modal-title">{initialData ? "Edit Event" : "Add New Event"}</h2>

            <form onSubmit={handleSubmit} className="event-modal-form">
                <input type="text"
                    name="name"
                    placeholder="Event name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="event-modal-input"
                />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="event-modal-input"
                />
                <input type="number"
                    name="ticketsSold"
                    placeholder="Tickets Sold"
                    value={formData.ticketsSold}
                    onChange={handleChange}
                    required
                    className="event-modal-input"
                />

                <select name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="event-modal-input"
                >
                    <option value={"Active"}>Active</option>
                    <option value={"Inactive"}>Inactive</option>
                </select>

                <div className="event-modal-actions">
                    <button type="submit" className="event-modal-save-btn">
                        {initialData ? "Update Event" : "Create Event"}
                    </button>
                    <button onClick={onClose} className="event-modal-cancel-btn">Cancel</button>
                </div>
            </form>
        </Modal>
    );
}