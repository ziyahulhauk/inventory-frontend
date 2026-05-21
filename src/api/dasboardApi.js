router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    const products = await Product.find();

    const totalRevenue = products.reduce(
      (sum, p) => sum + (p.price * (p.sold || 0)),
      0
    );

    const lowStockProducts = products.filter(
      (p) => p.stock <= 5
    );

    res.json({
      totalRevenue,
      lowStockProducts,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});