import React, { useEffect, useState } from "react";

function FetchData() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("")
            .then((response) => response.json())
             => console.log(error));
    }, []);

    return (
        <div>
            <h2>Hello</h2>
            {data.map((item) => (
                <div key={item.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    );
}

export default FetchData;