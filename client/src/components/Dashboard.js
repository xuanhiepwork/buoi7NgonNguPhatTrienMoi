import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(5);

    const fetchProducts = async () => {
        // API EscuelaJS hỗ trợ title filter
        const res = await axios.get(`https://api.escuelajs.co/api/v1/products?title=${search}`);
        setProducts(res.data);
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => fetchProducts(), 500);
        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    return (
        <div className="container">
            <input
                type="text"
                placeholder="Tìm theo title..."
                onChange={(e) => setSearch(e.target.value)}
            />

            <select onChange={(e) => setLimit(parseInt(e.target.value))}>
                <option value="5">5 dòng</option>
                <option value="10">10 dòng</option>
                <option value="20">20 dòng</option>
            </select>

            <table className="zebra-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th className="hide-mobile">Description</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {products.slice(0, limit).map(p => (
                        <tr key={p.id} className={p.isDeleted ? "soft-deleted" : ""}>
                            <td>{p.id}</td>
                            <td>{p.title}</td>
                            <td className="desc-col">{p.description}</td>
                            <td>{p.price}$</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};