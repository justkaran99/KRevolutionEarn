import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#222', color: '#ccc', textAlign: 'center', padding: '10px 0' }}>
      © {new Date().getFullYear()} KRevolutionEarn — All Rights Reserved
    </footer>
  );
};

export default Footer;
