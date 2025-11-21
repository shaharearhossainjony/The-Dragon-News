import React from 'react';
import Logo from '../../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
      <div className="flex flex-col justify-center items-center mt-4 gap-5">
        <img src={Logo}></img>
        <p className='text-semibold text-accent'>Journalism Without Fear or Favour</p>
        <p className='text-semibold text-accent'>{format(new Date(),"EEEE, MMMM  dd, yyyy")}</p>
            
      </div>
    );
};

export default Header;