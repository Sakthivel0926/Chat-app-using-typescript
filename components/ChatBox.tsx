"use client";

import { useState } from "react";

interface Message {
  text: string;
  sender: string;
}

export default function ChatBox() {

  const [messages, setMessages] = useState<Message[]>([]);

  const [input, setInput] = useState("");

  const sendMessage = () => {

    if (input.trim() === "") return;

    const userMessage: Message = {
      text: input,
      sender: "You",
    };

    setMessages([...messages, userMessage]);

    setInput("");

    setTimeout(() => {
      const botMessage: Message = {
        text: "Message received!",
        sender: "Bot",
      };

      setMessages((prevMessages) => [
        ...prevMessages,
        botMessage,
      ]);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md bg-white border-2 border-black rounded-xl shadow-lg p-4">

      <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Chat Application
      </h1>

      <div className="h-80 border-2 border-gray-500 overflow-y-auto bg-gray-100 rounded-lg p-3 mb-4 ">

        {messages.map((message, index) => (

          <div
            key={index}
            className={`mb-2 flex ${
              message.sender === "You"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`px-4 py-2 rounded-lg max-w-xs ${
                message.sender === "You"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >

              <p className="font-semibold text-sm">
                {message.sender}
              </p>

              <p>{message.text}</p>

            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 text-gray-800">

        <input
          type="text"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded-lg"
        >
          Send
        </button>

      </div>
    </div>
  );
}