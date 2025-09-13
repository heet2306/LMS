const app = require('./app');

const PORT = process.env.PORT || 5000;
const host = '0.0.0.0';
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.listen(PORT, host, () => {
  console.log(`Listening on ${host}:${PORT}`);
});
