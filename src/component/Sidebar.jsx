import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Nav = styled.div`
  background: #15171c;
  height: 80px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 0 1rem;
`;

const NavIcon = styled.div`
  font-size: 2rem;
  height: 80px;
  display: flex;
  align-items: center;
  color: white;
  cursor: pointer;
`;

const SidebarNav = styled.nav`
  background: #15171c;
  width: 250px;
  height: 100vh;
  display: flex;
  justify-content: center;
  position: fixed;
  top: 0;
  left: ${({ isOpen }) => (isOpen ? '0' : '-100%')};
  transition: 350ms;
  z-index: 10;
`;

const SidebarWrap = styled.div`
  width: 100%;
`;

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true); // Start open for debugging

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Top navigation bar */}
      <Nav>
        <NavIcon onClick={toggleSidebar}>
          <FaBars />
        </NavIcon>
      </Nav>

      {/* Sidebar menu */}
      <SidebarNav isOpen={isOpen}>
        <SidebarWrap>
          <NavIcon onClick={toggleSidebar}>
            <FaTimes />
          </NavIcon>

          {/* Fallback hardcoded menu */}
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
            <li>
              <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>
                Contact
              </Link>
            </li>
          </ul>
        </SidebarWrap>
      </SidebarNav>
    </>
  );
};

export default Sidebar;
