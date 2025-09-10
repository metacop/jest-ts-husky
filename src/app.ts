import express, { Request, Response } from 'express';

const app = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/ping', (req: Request, res: Response) => {
  res.send('pong');
});

app.get('/task', (req: Request, res: Response) => {
  res.status(200).json(['asd']);
});

app.post('/task', (req: Request, res: Response) => {
  res.status(200).json({ id: 2, name: 'Mi tarea' });
});

export default app;
