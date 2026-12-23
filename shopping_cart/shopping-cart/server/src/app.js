import express from 'express';
import cors from 'cors';
import productRoutes from './routes/products.js';
import cartRoutes from './routes/cart.js';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/products', productRoutes);
  app.use('/cart', cartRoutes);

  // Unknown route
  app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

  // Central error handler: every thrown error ends up here
  app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({
      message: status === 500 ? 'Something went wrong' : err.message,
    });
  });

  return app;
}
