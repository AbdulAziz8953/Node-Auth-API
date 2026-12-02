require('dotenv').config();
const express = require('express');
const app = express();
const authRouter = require('./routes/authRoutes');

app.use(express.json());

app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});