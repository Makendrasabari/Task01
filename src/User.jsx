import React from "react";

export default function Usercard({ name, email, role }) {
  return (
    <div>
      <h3>Name: {name}</h3>
      <p>Email: {email}</p>
      <p>Role: {role}</p>
    </div>
  );
}