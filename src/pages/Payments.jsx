import { useState, useEffect } from "react";
import { payments } from '../data/mockData';
import "./payments.css"
import Table from '../components/Table';

export default function Payments() {
    const [pay, setPay] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // simulate API call
        setTimeout(() => {
            try {
                setPay(payments);
            } catch (err) {
                setError("Couldn't load payments: " + err.message);
            } finally {
                setLoading(false);
            }
        }, 800);
    }, []);

    if (loading) return <p className="text-muted">Loading transactions...</p>;
    if (error) return <p style={{ color: "var(--danger)" }}>{error}</p>;
    if (pay.length === 0) return(
        <p className="text-muted">
            No transactions yet.
        </p>
    );

    return (
        <div className="payments-page">
            <h1>Payments</h1>
            <Table
                className="payments-table"
                columns={["Event", "Date", "Amount", "Status"]}
                data={pay}
                renderRow={(pay) => (
                    <tr key={pay.id}>
                        <td>{pay.event}</td>
                        <td>{pay.date}</td>
                        <td>₦{pay.amount.toLocaleString()}</td>
                        <td>
                            <span className={`status ${pay.status.toLowerCase()}`}>
                                {pay.status}
                            </span>
                        </td>
                    </tr>
                )}
            />
        </div>
    )
}