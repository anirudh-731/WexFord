import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className='bg-gray-950 text-white flex justify-center items-center h-16 px-4'>
      <p className= 'text-center'>
        Copyright &copy; {currentYear} WexFord - All Rights Reserved
        </p>
    </footer>
  )
}
export default Footer 
  