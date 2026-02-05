// Initialize EmailJS with your public key
emailjs.init('ZQdXYp0DW1Qcdv9n5');

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");

// YES button click -> send email
yesBtn.addEventListener("click", () => {
  result.classList.remove("hidden");

  emailjs.send(
    "service_chxyqow",      // Your EmailJS service ID
    "template_aljf4st",     // Your EmailJS template ID
    {
      from_name: "Someone clicked YES",
      to_email: "rajeepkulung@gmail.com", // YOUR Gmail
      message: "Hey Rajib! Someone just clicked YES on your Valentine proposal 💖"
    }
  ).then(() => {
    console.log("✅ Email sent to your Gmail successfully!");
    alert("Notification sent to your Gmail!");
  }).catch((err) => {
    console.error("❌ Failed to send email:", err);
    alert("Failed to send email. Check console.");
  });
});

// NO button moves randomly
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 150 - 75;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
emailjs.send(
  "service_chxyqow",      // Your EmailJS service ID
  "template_aljf4st",     // Your EmailJS template ID
  {
    from_name: "Someone clicked YES",
    to_email: "rajeepkulung@gmail.com", // Your Gmail
    message: "Hey Rajib! Someone just clicked YES on your Valentine proposal 💖"
  }
)
// Function to create floating hearts from YES button
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const btnRect = yesBtn.getBoundingClientRect();
  heart.style.left = btnRect.left + btnRect.width / 2 + "px";
  heart.style.top = btnRect.top + "px";

  document.body.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => heart.remove(), 2000);
}
function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");

  flower.style.left = Math.random() * window.innerWidth + "px";
  flower.style.top = "-50px";
  flower.style.animationDuration = 4 + Math.random() * 3 + "s"; // Random speed

  document.body.appendChild(flower);

  // Remove flower after falling
  setTimeout(() => flower.remove(), 7000);
}

// Create flowers continuously every 500ms
setInterval(createFlower, 500);
yesBtn.addEventListener("click", () => {
    result.classList.remove("hidden");

    // Create multiple hearts
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 150);
    }

    emailjs.send(
        "service_chxyqow",
        "template_aljf4st",
        {
            from_name: "Someone clicked YES",
            to_email: "rajeepkulung@gmail.com",
            message: "Hey Rajib! Someone just clicked YES on your Valentine proposal 💖"
        }
    ).then(() => {
        console.log("✅ Email sent to your Gmail successfully!");
        alert("Notification sent to your Gmail!");
    }).catch((err) => {
        console.error("❌ Failed to send email:", err);
        alert("Failed to send email. Check console.");
    });
});
