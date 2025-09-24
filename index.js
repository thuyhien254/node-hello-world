const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Định nghĩa route chính
app.get('/', (req, res) => {
	res.send('Hello World from Node.js!');
});

// Khởi động server
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
