<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact | NewsHub</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;800&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header id="header">
    <div class="header-main" style="border-bottom:3px solid var(--primary)">
      <div class="container" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px">
        <a href="/" class="logo">
          <div class="logo-icon">N</div>
          <div class="logo-text"><span>NewsHub</span><span>Your Trusted News Source</span></div>
        </a>
        <a href="/" style="color:var(--primary);font-weight:700">← Home</a>
      </div>
    </div>
  </header>
  <main>
    <div class="container" style="padding:48px 16px;max-width:700px">
      <h1 style="font-family:var(--font-display);font-size:36px;color:var(--secondary);margin-bottom:32px">Contact Us</h1>
      <div style="display:grid;gap:16px;grid-template-columns:1fr 1fr;margin-bottom:32px">
        <div style="background:white;padding:24px;border-radius:8px;box-shadow:var(--card-shadow)">
          <div style="font-size:28px;margin-bottom:8px">📧</div>
          <h3 style="font-family:var(--font-display);margin-bottom:4px">Email</h3>
          <p style="color:var(--text-muted);font-size:14px">contact@newshub.com</p>
        </div>
        <div style="background:white;padding:24px;border-radius:8px;box-shadow:var(--card-shadow)">
          <div style="font-size:28px;margin-bottom:8px">📍</div>
          <h3 style="font-family:var(--font-display);margin-bottom:4px">Address</h3>
          <p style="color:var(--text-muted);font-size:14px">Phnom Penh, Cambodia</p>
        </div>
      </div>
      <div style="background:white;padding:32px;border-radius:8px;box-shadow:var(--card-shadow)">
        <h2 style="font-family:var(--font-display);margin-bottom:20px">Send a Message</h2>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <div><label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">Name</label><input type="text" placeholder="Your name" style="width:100%;padding:9px 12px;border:1.5px solid #e0e0e0;border-radius:5px;font-size:14px;outline:none"></div>
            <div><label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">Email</label><input type="email" placeholder="your@email.com" style="width:100%;padding:9px 12px;border:1.5px solid #e0e0e0;border-radius:5px;font-size:14px;outline:none"></div>
          </div>
          <div><label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">Subject</label><input type="text" placeholder="Subject" style="width:100%;padding:9px 12px;border:1.5px solid #e0e0e0;border-radius:5px;font-size:14px;outline:none"></div>
          <div><label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">Message</label><textarea rows="5" placeholder="Your message..." style="width:100%;padding:9px 12px;border:1.5px solid #e0e0e0;border-radius:5px;font-size:14px;outline:none;resize:vertical"></textarea></div>
          <button style="background:var(--primary);color:white;border:none;padding:11px 24px;border-radius:5px;font-size:14px;font-weight:700;cursor:pointer" onclick="alert('Message sent! (Demo only)')">Send Message</button>
        </div>
      </div>
    </div>
  </main>
  <footer><div class="footer-bottom" style="background:var(--secondary)"><div class="container"><p>© 2024 NewsHub.</p></div></div></footer>
</body>
</html>
