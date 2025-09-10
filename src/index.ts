import app from './app.js';

const port: number = Number(process.env.PORT) || 3002;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
