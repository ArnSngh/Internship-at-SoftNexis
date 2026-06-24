const Product = require('../models/Product');

// ─── GET /api/products  (paginated + optional text search) ────────────────────
exports.getAllProducts = async (req, res) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;
    const { query } = req.query;

    // Task 4: text search filter
    const filter = query ? { $text: { $search: query } } : {};

    const [products, total] = await Promise.all([
      Product.find(filter)
        .select('name price description inStock image category createdAt')
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.json({
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        limit,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ─── GET /api/products/:id ────────────────────────────────────────────────────
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ─── POST /api/products  (protected) ─────────────────────────────────────────
exports.createProduct = async (req, res) => {
  try {
    const productData = { ...req.body };

    // Task 4: file upload via Multer
    if (req.file) {
      productData.image = `/uploads/${req.file.filename}`;
    }

    const product = await Product.create(productData);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ─── PUT /api/products/:id  (protected) ──────────────────────────────────────
exports.updateProduct = async (req, res) => {
  try {
    const productData = { ...req.body };

    if (req.file) {
      productData.image = `/uploads/${req.file.filename}`;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      productData,
      { new: true, runValidators: true }
    );

    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ─── DELETE /api/products/:id  (protected) ────────────────────────────────────
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// ─── GET /api/products/search  (Task 4 text search) ──────────────────────────
exports.searchProducts = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || !query.trim()) return res.json({ data: [] });

    const results = await Product.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .lean();

    res.json({ data: results });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
