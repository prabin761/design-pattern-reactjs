import React, { useRef, useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const messageRef = useRef(); // using ref for message

  const handleSubmit = (e) => {
    p.preventDefault();
    if (!name) {
      alert("name required");
      return;
    }
    if (!email.includes("@")) {
      alert("valid email required");
      return;
    }
  };
  return (
    <form className="flex flex-col" onSubmit={handleSubmit}>
      <input
        className="border rounded-2xl p-2 my-3"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        className="border rounded-2xl p-2 my-3"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <textarea
        className="border rounded-2xl p-2 my-3"
        ref={messageRef}
        placeholder="your message"
      />

      <button className="bg-purple-500 text-white p-1 rounded" type="submit">
        send Feedback
      </button>
    </form>
  );
}

export default FeedbackForm;
