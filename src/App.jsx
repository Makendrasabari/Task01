import React from "react";
import UserCard from "./User";

export default function App() {
   <UserCard/>
  return (
   
    <div>
      <h1>User Details</h1>

      <UserCard 
        name="Makendra Sabari" 
        email="makendra@gmail.com" 
        role="Frontend Developer" 
      />

      <UserCard 
        name="Nithisram" 
        email="nithisram@gmail.com" 
        role="Full Stack Developer" 
      />

      <UserCard 
        name="Prasanna" 
        email="prasanna@gmail.com" 
        role="UI Designer" 
      />

      <UserCard 
        name="Rahulkanth" 
        email="rahulkanth@gmail.com" 
        role="Full Stack Developer" 
      />

      <UserCard 
        name="Dinesh" 
        email="dinesh@gmail.com" 
        role="Tester" 
      />
         <UserCard 
        name="Manikandan" 
        email="manikandan@gmail.com" 
        role="Tester" 
      />
      
      
    </div>
  );
}