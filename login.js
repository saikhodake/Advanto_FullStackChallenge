const handleLogin = (e) => {
  e.preventDefault();

  fetch("http://localhost:5000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: "Password@123" }), // 👈 you can add password field properly
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.token) {
        setUser({ email, role: data.role }); // store user info
        navigate("/stores");
      } else {
        alert("Login failed");
      }
    })
    .catch((err) => console.error(err));
};
