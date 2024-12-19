const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public')); // Serve static files (HTML, CSS)

app.get('/api', (req, res) => {
    res.send({ message: 'Hello Backend!' });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
const mysql = require('mysql');
const connection = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '',
   database: 'mon_database'
});

connection.connect((err) => {
   if (err) throw err;
   console.log('Connected to MySQL Database!');
});
document.getElementById('review-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const reviewText = event.target.review.value;
    const rating = event.target.rating.value;
    const reviewerName = prompt("Please enter your name:");

    const newReview = document.createElement('div');
    newReview.classList.add('box');
    newReview.innerHTML = `
        <div class="stars">
            ${'<i class="fas fa-star"></i>'.repeat(rating)} <!-- Ajouter les étoiles en fonction de la note -->
        </div>
        <p>${reviewText}</p>
        <div class="user">
            <img src="user-image1.jpg" alt="User Image">
            <div class="user-info">
                <h3>${reviewerName}</h3> <!-- Afficher le nom dynamique -->
                <span>Happy Customer</span>
            </div>
        </div>
        <span class="fas fa-quote-right"></span>
    `;

    document.getElementById('review-box-container').appendChild(newReview);

    event.target.reset();
});

