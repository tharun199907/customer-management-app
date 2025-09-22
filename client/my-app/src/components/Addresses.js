import React, { useState, useEffect } from "react";
import axios from "axios";

function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    customer_id: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    const res = await axios.get("http://localhost:5000/api/addresses");
    setAddresses(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/addresses", form);
    setForm({ customer_id: "", street: "", city: "", state: "", pincode: "" });
    fetchAddresses();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/addresses/${id}`);
    fetchAddresses();
  };

  return (
    <div>
      <h2>Address List</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="customer_id"
          placeholder="Customer ID"
          value={form.customer_id}
          onChange={handleChange}
          required
        />
        <input
          name="street"
          placeholder="Street"
          value={form.street}
          onChange={handleChange}
          required
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />
        <input
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
          required
        />
        <input
          name="pincode"
          placeholder="Pin Code"
          value={form.pincode}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Address</button>
      </form>

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer ID</th>
            <th>Street</th>
            <th>City</th>
            <th>State</th>
            <th>Pincode</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {addresses.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.customer_id}</td>
              <td>{a.street}</td>
              <td>{a.city}</td>
              <td>{a.state}</td>
              <td>{a.pincode}</td>
              <td>
                <button onClick={() => handleDelete(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AddressList;
