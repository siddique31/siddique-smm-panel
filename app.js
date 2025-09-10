const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

// Demo services list
let services = [
  { id: 1, name: "Instagram Followers", rate: 1.5 },
  { id: 2, name: "YouTube Views", rate: 2.0 },
  { id: 3, name: "TikTok Likes", rate: 1.2 },
];

// Orders memory (demo)
let orders = [];

// Home route
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Siddique Nawab - SMM Panel</title>
      </head>
      <body style="font-family: Arial; text-align: center; margin-top: 50px;">
        <h1 style="color: darkblue;">Siddique Nawab</h1>
        <h3>Welcome to your Free SMM Panel 🚀</h3>
        <p>Use API or go to <a href="/services">/services</a> to check available services.</p>
      </body>
    </html>
  `);
});

// Services route
app.get("/services", (req, res) => {
  res.json(services);
});

// Create new order
app.post("/order", (req, res) => {
  const { service, link, quantity } = req.body;
  const order = {
    id: orders.length + 1,
    service,
    link,
    quantity,
    status: "processing",
  };
  orders.push(order);
  res.json({ success: true, order });
});

// Check order status
app.get("/order/:id", (req, res) => {
  const order = orders.find((o) => o.id == req.params.id);
  if (!order) return res.json({ success: false, message: "Order not found" });
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`✅ Siddique Nawab SMM Panel running on port ${PORT}`);
});
