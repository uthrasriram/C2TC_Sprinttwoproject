import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAdmin } from "../api";
import styled from "styled-components";

const FormWrapper = styled.div`
  max-width: 500px;
  margin: 3rem auto;
  padding: 2rem;
  background: rgba(255,255,255,0.24);
  border-radius: 18px;
  box-shadow: 0 5px 27px 0 rgba(31,38,135,0.13);
  backdrop-filter: blur(6px);
`;

function AddAdmin() {
  const [form, setForm] = useState({
    adminid:"",
    adminName: "",
    email: "",
    password: "",
    phone: "",
    role: "",
    status: ""
  });
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAdmin(form); // do not send adminId on create
      navigate("/home");
    } catch (err) {
      setError("Failed to add admin. Please check your input.");
    }
  };

  return (
    <FormWrapper>
      <h2>Add New Admin</h2>
      <form onSubmit={handleSubmit}>
        <input name="adminName" placeholder="Admin Name" value={form.adminName} onChange={handleChange} required/><br/><br/>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required/><br/><br/>
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required/><br/><br/>
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required/><br/><br/>
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} required/><br/><br/>
        <input name="status" placeholder="Status" value={form.status} onChange={handleChange} required/><br/><br/>
        <button type="submit">Add</button>
      </form>
      {error && <p style={{color:"red"}}>{error}</p>}
    </FormWrapper>
  );
}

export default AddAdmin;