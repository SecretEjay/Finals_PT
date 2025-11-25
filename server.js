// 1. Import Express
const express = require("express");

// 2. Initialize the app
const app = express();
const PORT = process.env.PORT || 3000;

// 3. Serve static files (for Profile.jpg and tenor.gif)
app.use(express.static("img_source"));

// 4. Define the route
app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Hello Cloud</title>
<style>
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: url("/tenor.gif") no-repeat center center fixed;
    background-size: cover;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    color: #e2e8f0;
  }

  .profile-card {
    background-color: rgba(22, 27, 34, 0.6); /* semi-transparent to show GIF behind */
    padding: 30px 40px;
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.25);
    display: flex;
    align-items: center;
    max-width: 600px;
    width: 90%;
    animation: glowPulse 3s ease-in-out infinite;
  }

  @keyframes glowPulse {
    0% { box-shadow: 0 0 15px rgba(14, 165, 233, 0.25); }
    50% { box-shadow: 0 0 30px rgba(14, 165, 233, 0.6); }
    100% { box-shadow: 0 0 15px rgba(14, 165, 233, 0.25); }
  }

  .profile-img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #0ea5e9;
    margin-right: 25px;
    animation: glowPulse 3s ease-in-out infinite;
  }

  .profile-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  h1 { color: #0ea5e9; margin-bottom: 5px; }
  h2 { color: #38bdf8; margin-top: 0; }

  .quote-box {
    margin-top: 15px;
    font-style: italic;
    color: #cbd5e1;
    font-size: 1em;
    padding: 10px;
    line-height: 1.5;
    background-color: #1e293b;
    border-left: 5px solid #0ea5e9;
    border-radius: 5px;
  }

  .typing {
    overflow: hidden;
    border-right: 3px solid #0ea5e9;
    display: inline-block;
    animation: blinkCursor 0.75s infinite;
    font-weight: bold;
    white-space: normal;
    color: #e2e8f0;
  }

  @keyframes blinkCursor {
    0% { border-color: transparent; }
    50% { border-color: #0ea5e9; }
    100% { border-color: transparent; }
  }
</style>
</head>
<body>
  <div class="profile-card">
    <img src="/Profile.jpg" alt="Profile Picture" class="profile-img" />
    <div class="profile-info">
      <h1>Edward John Alawag</h1>
      <h2>BSIT - 4101</h2>
      <div class="quote-box">
        <span id="quote" class="typing"></span>
      </div>
    </div>
  </div>

  <audio id="typeSound" volume="0.2">
    <source src="https://assets.mixkit.co/active_storage/sfx/2356/2356-preview.mp3" type="audio/mpeg">
  </audio>

  <script>
    function typeEffectLoop(elementId, text, speed = 55, sound = true) {
      const el = document.getElementById(elementId);
      const audio = document.getElementById("typeSound");
      let index = 0;
      let deleting = false;

      function type() {
        if (!deleting) {
          if (index < text.length) {
            const span = document.createElement("span");
            span.textContent = text.charAt(index);
            el.appendChild(span);
            if (sound) { audio.currentTime = 0; audio.volume = 0.12; audio.play(); }
            index++;
            setTimeout(type, speed);
          } else {
            setTimeout(() => { deleting = true; type(); }, 1500);
          }
        } else {
          if (el.textContent.length > 0) {
            el.textContent = el.textContent.slice(0, -1);
            setTimeout(type, 30);
          } else {
            deleting = false;
            index = 0;
            setTimeout(type, 600);
          }
        }
      }
      type();
    }

    typeEffectLoop(
      "quote",
      "Life's not about how fast you run or how high you climb... it's about how well you bounce.",
      55,
      true
    );
  </script>
</body>
</html>`);
});

// 5. Start server
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
