// GET /pack is the page behind the small QR code on every packet.
// The full address comes from the PACK_ADDRESS setting in Vercel, never from the code,
// so it can be changed later without printing new packets.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const page = (address) => `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Your pack · Crunch Club</title>
<meta name="robots" content="noindex,noarchive">
<meta name="theme-color" content="#6E1626">
<link rel="icon" href="/favicon.svg">
<link rel="stylesheet" href="/page.css">
</head>
<body>
<header class="ph"><a class="logo" href="/" aria-label="Crunch Club home"><img src="/img/logo.png?v=2" alt="crunch club, gourmet popcorn"></a><nav><a href="/#products" class="pp">Popcorns</a><a href="/#about" class="ab">About</a><a href="/#products" class="po">Pre-order</a></nav></header>
<main class="pg">
<h1>your pack</h1>
<p>The details that didn't fit on the packet.</p>
<h2>Marketed by</h2>
<p>${address ? esc(address) : "Crunch Club, Posangipur, Janakpuri, Delhi – 110058. Message us and we'll send you the full address."}</p>
<p>FSSAI Reg. No. 23326006006542</p>
<h2>Manufactured and packed by</h2>
<p>Krackle Foods Pvt. Ltd., A-82, Ground Floor, Naraina Industrial Area Phase I, New Delhi – 110028</p>
<p>FSSAI Lic. No. 13322999000024</p>
<h2>Customer care</h2>
<div class="cards">
<div class="card"><b>WhatsApp or call</b><a href="https://wa.me/919315922987">+91 93159 22987</a></div>
<div class="card"><b>Email</b><a href="mailto:crunch.clubco@gmail.com">crunch.clubco@gmail.com</a></div>
</div>
<h2>Something wrong with your pack?</h2>
<p>Message us within 48 hours with an unboxing video and the batch number from the back. We'll replace it or refund it.</p>
<p style="margin-top:30px"><a class="btn" href="/#products">See all 11 flavours</a></p>
</main>
<footer><div class="ft"><img class="flogo" src="/img/logo-full.png" alt="Crunch Club gourmet popcorn logo"></div><nav class="lg" aria-label="Policies"><a href="/contact.html">Contact</a><a href="/shipping.html">Shipping</a><a href="/refund.html">Refunds</a><a href="/terms.html">Terms</a><a href="/privacy.html">Privacy</a></nav></footer>
</body>
</html>
`;

module.exports = async (req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex, noarchive");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300");
  res.end(page((process.env.PACK_ADDRESS || "").trim()));
};
