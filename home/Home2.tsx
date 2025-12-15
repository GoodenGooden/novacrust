
import React, { useState } from 'react';
import Header from './Header';
import Email from './Email';
import Phoneno from './Phoneno';
import Button from './Button';

export default function Home2() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#013941] p-4">
      <div className="w-full max-w-[640px] h-[727px] flex flex-col items-center bg-white rounded-[30px] border border-white p-6 gap-6">

        {/* Header */}
        <Header />

        {/* Email input */}
        <Email 
          label="Email Address"
          value={email}
          onChange={setEmail}
        />

        {/* Phone input */}
        <Phoneno 
          value={phone}
          onChange={setPhone}
        />

        {/* Button */}
        <div className="mt-auto w-full px-4">
          <Button 
            text="Next" 
            className="w-full" 
          />
        </div>
      </div>
    </div>
  );
}








