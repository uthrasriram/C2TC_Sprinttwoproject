import React from "react";
import { Link } from "react-router-dom";
import AdminList from "./AdminList";
import styled from "styled-components";

const HomeWrapper = styled.div`
  background: linear-gradient(135deg, #f7971e 10%, #ffd200 100%);
  min-height: 100vh;
  padding: 2rem;
`;

const NavBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const NavButton = styled(Link)`
  padding: 0.5rem 1rem;
  border: none;
  background: #fff176;
  border-radius: 12px;
  font-weight: bold;
  color: #555;
  text-decoration: none;
  margin-left: 10px;
  box-shadow: 0px 5px 20px #fbbd08, 0px 1.5px 3px #ffd20030 inset;
  :hover {
    background: #ffe082;
  }
`;

function HomePage() {
  return (
    <HomeWrapper>
      <NavBar>
        <h2>Admin Dashboard</h2>
        <div>
          <NavButton to="/add">Add Admin</NavButton>
          <NavButton to="/">Logout</NavButton>
        </div>
      </NavBar>
      <AdminList />
    </HomeWrapper>
  );
}

export default HomePage;