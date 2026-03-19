import React, { useEffect, useState } from 'react';
import { getRecommendations } from './services/api';

function App() {
    const [recs, setRecs] = useState([]);
    const [user, setUser] = useState(1);

    useEffect(() => {
        getRecommendations(user).then(data => setRecs(data.items));
    }, [user]);

    return (
        <div className="App">
            <h1>Recommended for You</h1>
            <div className="grid">
                {recs.map(item => (
                    <div key={item.id} className="card">
                        <h3>{item.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}