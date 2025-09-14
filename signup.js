const handleSubmit = (e) => {
  e.preventDefault();

  fetch("http://localhost:5000/api/users/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),

  })
  await axios.post("http://localhost:5000/api/users/signup", form);

    .then((res) => res.json())
    .then((data) => {
      alert(data.message || "Signup complete");
      console.log(data);
    })
    .catch((err) => console.error(err));
};
