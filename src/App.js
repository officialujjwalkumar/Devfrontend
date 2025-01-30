import React, { useState } from "react";
import { Field, Form, Formik } from "formik";
import { Copy } from "lucide-react";

const API_URL = "https://pin.handlemyweb.site/backend/generate_pin.php"; 

const App = () => {
  const [pin4, setPin4] = useState("");
  const [pin6, setPin6] = useState("");
  const [devanagariWord, setDevanagariWord] = useState("");

  const fetchDevanagariAndPIN = async (word) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word }),
      });

      const data = await response.json();
      if (data.error) {
        console.error("API Error:", data.error);
        return;
      }

      setDevanagariWord(data.word);
      setPin4(data.pin4);
      setPin6(data.pin6);
    } catch (error) {
      console.error("Error fetching PIN:", error);
    }
  };

  return (
    <div className="container mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">Devanagari PIN Generator</h1>

      <Formik initialValues={{ word: "" }} onSubmit={(values) => fetchDevanagariAndPIN(values.word)}>
        {() => (
          <Form className="space-y-4">
            <Field name="word" className="border p-2 rounded w-full" placeholder="Enter a word" />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Generate PIN</button>
          </Form>
        )}
      </Formik>

      {devanagariWord && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Devanagari Word: {devanagariWord}</h2>
          <p>4-Digit PIN: {pin4} <button onClick={() => navigator.clipboard.writeText(pin4)}>📋</button></p>
          <p>6-Digit PIN: {pin6} <button onClick={() => navigator.clipboard.writeText(pin6)}>📋</button></p>
        </div>
      )}
    </div>
  );
};

export default App;