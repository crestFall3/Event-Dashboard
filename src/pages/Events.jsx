/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { events as initialEvents } from "../data/mockData";
import EventModal from "../components/EventModal";
import Table from "../components/Table";
import "./events.css";

/**
 * Events Management Component
 * 
 * A React component that displays and manages a list of events with full CRUD operations.
 * Allows users to create, read, update, and delete events through an interactive table interface.
 * 
 * @component
 * @returns {JSX.Element} A rendered events management dashboard with a table and modal form
 * 
 * @state {Array} events - Array of event objects containing id, name, date, ticketsSold, and status
 * @state {boolean} isModalOpen - Controls visibility of the event creation/editing modal
 * @state {Object|null} editingEvent - Stores the currently selected event for editing, null if creating new
 * 
 * @function handleSave
 * @param {Object} eventData - The event data to save (name, date, ticketsSold, status)
 * @description Saves a new event or updates an existing one. If editingEvent exists, updates that event
 * in the array; otherwise creates a new event with a unique timestamp ID
 * 
 * @function handleEdit
 * @param {Object} event - The event object to edit
 * @description Sets the selected event as the editing target and opens the modal form
 * 
 * @function handleDelete
 * @param {number} id - The unique identifier of the event to delete
 * @description Removes an event from the events array by filtering out the matching ID
 * 
 * @description The component renders:
 * - A heading "Events Management"
 * - A "+ New Event" button to trigger modal for new event creation
 * - A table displaying all events with columns: Name, Date, Tickets Sold, Status, and Actions
 * - Edit and Delete buttons in the Actions column for each event row
 * - An EventModal component for creating/editing events (controlled by isModalOpen state)
 */
export default function Events() {
    const [events, setEvents] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load events from localStorage per user
        try {
            const userProfile = JSON.parse(localStorage.getItem('userProfile')) || { email: 'default' };
            const userKey = `events_${userProfile.email}`;
            const savedEvents = localStorage.getItem(userKey);
            if (savedEvents) {
                setEvents(JSON.parse(savedEvents));
            } else {
                setEvents(initialEvents); // fallback to mockData
            }
        } catch (error) {
            console.error("Error loading events from localStorage:", error);
            setEvents(initialEvents);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading) return <p className="text-muted">Loading events…</p>;

    const handleSave = (eventData) => {
        let updatedEvents;
        if (editingEvent) {
            updatedEvents = events.map((e) =>
                e.id === editingEvent.id ? { ...e, ...eventData } : e
            );
        } else {
            updatedEvents = [
                ...events,
                { ...eventData, id: Date.now() },
            ];
        }
        setEvents(updatedEvents);
        // Save to localStorage per user
        const userProfile = JSON.parse(localStorage.getItem('userProfile')) || { email: 'default' };
        const userKey = `events_${userProfile.email}`;
        localStorage.setItem(userKey, JSON.stringify(updatedEvents));
        setEditingEvent(null);
    };


    const handleEdit = (event) => {
        setEditingEvent(event);
        setIsModalOpen(true);
    }

    const handleDelete = (id) => {
        const updatedEvents = events.filter((e) => e.id !== id);
        setEvents(updatedEvents);
        // Save to localStorage per user
        const userProfile = JSON.parse(localStorage.getItem('userProfile')) || { email: 'default' };
        const userKey = `events_${userProfile.email}`;
        localStorage.setItem(userKey, JSON.stringify(updatedEvents));
    };

    return (
        <div>
            <h1>Events Management</h1>

            <button
                className="new-event-btn"
                onClick={() => setIsModalOpen(true)}
            >
                + New Event
            </button>

            {events.length === 0 ? (
                <p className="text-muted">
                    No events yet. Create your first event to get started.
                </p>
            ) : (
                <div className="events-page">
                    <Table
                        className="events-table"
                        columns={["Name", "Date", "Tickets Sold", "Status", "Actions"]}
                        data={events}
                        renderRow={(event) => (
                            <tr key={event.id}>
                                <td>{event.name}</td>
                                <td>{event.date}</td>
                                <td>{event.ticketsSold}</td>
                                <td>{event.status}</td>
                                <td className="actions">
                                    <button className="edit-btn" onClick={() => handleEdit(event)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDelete(event.id)}>Delete</button>
                                </td>
                            </tr>
                        )}
                    />
                </div>
            )}

            <EventModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingEvent(null);
                }}
                onSave={handleSave}
                initialData={editingEvent}
            />
        </div>
    );
}
