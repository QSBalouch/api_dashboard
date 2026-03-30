import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to fetch data!");
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="status">Loading...</p>;
    if (error) return <p className="status error">{error}</p>;

    return (
        <div className="table-container">
            <div className="table-header">
                <span>Name</span>
                <span>Email</span>
                <span>Phone</span>
                <span>Company</span>
                <span>Website</span>
            </div>

            {data.map((user) => (
                <div className="table-row" key={user.id}>
                    <div className="row-item" data-label="Name">{user.name}</div>
                    <div className="row-item" data-label="Email">{user.email}</div>
                    <div className="row-item" data-label="Phone">{user.phone}</div>
                    <div className="row-item" data-label="Company">{user.company.name}</div>
                    <div className="row-item" data-label="Website">{user.website}</div>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;