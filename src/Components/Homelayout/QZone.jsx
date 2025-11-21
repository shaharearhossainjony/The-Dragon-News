import React from 'react';
import SwimmingImage from '../../assets/swimming.png'
import PlaygroundImage from '../../assets/playground.png'
import ClassImage from '../../assets/class.png'
import BG from '../../assets/bg.png'

const QZone = () => {
    return (
      <div className="bg-base-200 p-3">
        <h2 className="font-bold mb-5">Qzone</h2>
        <div className='space-y-5'>
          <img src={SwimmingImage} alt="SwimmingImage" />
          <img src={ClassImage} alt="ClassImage" />
                <img src={PlaygroundImage} alt="PlaygroundImage" />
                <img src={BG}></img>
        </div>
      </div>
    );
};

export default QZone;