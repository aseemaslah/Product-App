const express = require('express');
const router = express.Router();
const Cart = require('../model/cart');

// ✅ Add product to cart
router.post('/add', async (req, res) => {
  try {
    const { userId, product } = req.body;
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [product] });
    } else {
      const existingItem = cart.items.find(item => item.productId === product.productId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.items.push(product);
      }
    }

    await cart.save();
    res.status(200).json({ message: 'Product added to cart', cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// ✅ Get user cart
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.status(200).json(cart || { items: [] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// ✅ Remove item from cart
router.delete('/:userId/:productId', async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(item => item.productId !== productId);
    await cart.save();

    res.json({ message: 'Item removed', cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// ✅ Update quantity
router.put('/update', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(i => i.productId === productId);
    if (item) item.quantity = quantity;

    await cart.save();
    res.json({ message: 'Quantity updated', cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update quantity' });
  }
});
// Decrease quantity of a product
router.put('/:userId/:productId/decrease', async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const item = cart.items.find(i => i.productId === productId);
    if (!item) return res.status(404).json({ message: 'Item not found in cart' });

    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      // Optional: remove item if quantity becomes 0
      cart.items = cart.items.filter(i => i.productId !== productId);
    }

    await cart.save();
    res.json({ message: 'Quantity decreased', cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to decrease quantity' });
  }
});


module.exports = router;
