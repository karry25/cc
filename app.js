const form = document.getElementById("itemForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  await fetch("http://<EC2_PUBLIC_IP>:5000/add-item", { // replace <EC2_PUBLIC_IP> with your EC2 public IPv4
    method: "POST",
    body: formData
  });

  alert("Item Added!");
  form.reset(); // reset form after submission
});