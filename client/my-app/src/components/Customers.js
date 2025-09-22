import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingCustomer) {
      setEditingCustomer({ ...editingCustomer, [name]: value });
    } else {
      setNewCustomer({ ...newCustomer, [name]: value });
    }
  };

  const addCustomer = async () => {
    try {
      await axios.post("http://localhost:5000/api/customers", newCustomer);
      setNewCustomer({
        first_name: "",
        last_name: "",
        phone: "",
        city: "",
        state: "",
        pincode: "",
      });
      fetchCustomers();
    } catch (err) {
      console.error("Error adding customer:", err);
    }
  };

  const updateCustomer = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/customers/${editingCustomer.id}`,
        editingCustomer
      );
      setEditingCustomer(null);
      fetchCustomers();
    } catch (err) {
      console.error("Error updating customer:", err);
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/customers/${id}`);
      fetchCustomers();
    } catch (err) {
      console.error("Error deleting customer:", err);
    }
  };

  return (
    <div>
      <h2>Customers</h2>
      <div>
        <input
          type="text"
          name="first_name"
          placeholder="First Name"
          value={
            editingCustomer
              ? editingCustomer.first_name
              : newCustomer.first_name
          }
          onChange={handleChange}
        />
        <input
          type="text"
          name="last_name"
          placeholder="Last Name"
          value={
            editingCustomer ? editingCustomer.last_name : newCustomer.last_name
          }
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={editingCustomer ? editingCustomer.phone : newCustomer.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={editingCustomer ? editingCustomer.city : newCustomer.city}
          onChange={handleChange}
        />
        <input
          type="text"
          name="state"
          placeholder="State"
          value={editingCustomer ? editingCustomer.state : newCustomer.state}
          onChange={handleChange}
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={
            editingCustomer ? editingCustomer.pincode : newCustomer.pincode
          }
          onChange={handleChange}
        />

        {editingCustomer ? (
          <button onClick={updateCustomer}>Update Customer</button>
        ) : (
          <button onClick={addCustomer}>Add Customer</button>
        )}
        {editingCustomer && (
          <button onClick={() => setEditingCustomer(null)}>Cancel</button>
        )}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>City</th>
            <th>State</th>
            <th>Pincode</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.first_name}</td>
              <td>{customer.last_name}</td>
              <td>{customer.phone}</td>
              <td>{customer.city}</td>
              <td>{customer.state}</td>
              <td>{customer.pincode}</td>
              <td>
                <button onClick={() => setEditingCustomer(customer)}>
                  Edit
                </button>
                <button onClick={() => deleteCustomer(customer.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;
