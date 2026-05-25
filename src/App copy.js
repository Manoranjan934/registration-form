import React, { useState } from "react";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!formData.name || !formData.email || !formData.education) {
      alert("Please fill all fields");
      return;
    }

    alert("Registration Successful 👍");

    console.log(formData);
  };

  return (

    <div style={styles.container}>

      {/* Dark Overlay */}
      <div style={styles.overlay}></div>

      {/* Form Card */}
      <div style={styles.card}>

        <h1 style={styles.heading}>
          Welcome To CTS
        </h1>

        <p style={styles.subText}>
          Company Registration Form
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="education"
            placeholder="Enter Your Qualification"
            value={formData.education}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    /* Background Image */
    backgroundImage: "url('/image.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    fontFamily: "Arial",
    position: "relative"
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.4)"
  },

  card: {
    width: "380px",
    padding: "35px",
    borderRadius: "20px",

    background: "rgba(255,255,255,0.15)",

    backdropFilter: "blur(10px)",

    boxShadow: "0px 8px 32px rgba(0,0,0,0.3)",

    textAlign: "center",

    position: "relative",
    zIndex: 10
  },

  heading: {
    color: "white",
    fontSize: "36px",
    marginBottom: "10px"
  },

  subText: {
    color: "#f2f2f2",
    marginBottom: "25px",
    fontSize: "16px"
  },

  form: {
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "14px",
    margin: "12px 0",

    borderRadius: "10px",
    border: "none",

    outline: "none",

    fontSize: "16px",

    background: "rgba(255,255,255,0.8)"
  },

  button: {
    padding: "14px",
    marginTop: "15px",

    borderRadius: "10px",
    border: "none",

    backgroundColor: "#ff6600",

    color: "white",

    fontSize: "18px",
    fontWeight: "bold",

    cursor: "pointer",

    transition: "0.3s"
  }
};

export default App;