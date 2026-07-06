import express from 'express';
import appRouter from './app';
import createUsersTable from './migrate';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // parse JSON request bodies

app.use(appRouter);

createUsersTable().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
