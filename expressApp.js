
import express from "express";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initial movie data
let movies = [
    {
        id: 1,
        title: "Space Voyager",
        language: "English",
        genre: "Sci-Fi",
        ticketPrice: 250,
        seatsAvailable: 40
    },
    {
        id: 2,
        title: "Dil Ka Safar",
        language: "Hindi",
        genre: "Romance",
        ticketPrice: 200,
        seatsAvailable: 0
    },
    {
        id: 3,
        title: "Laugh Riot",
        language: "Hindi",
        genre: "Comedy",
        ticketPrice: 180,
        seatsAvailable: 25
    }
];

// Q1. GET / - Welcome page
app.get("/", (req, res) => {
    res.status(200).send(`
        <html>
        <head><title>Cinema Home</title></head>
        <body>
            <h1>Welcome to ABC Cinema</h1>
            <p>Book your favourite movie tickets here!</p>
        </body>
        </html>
    `);
});

// Q1. GET /contact
app.get("/contact", (req, res) => {
    res.status(200).send(`
        <html>
        <head><title>Contact Us</title></head>
        <body>
            <h1>ABC Cinema</h1>
            <p>Address: Ghaziabad, Uttar Pradesh</p>
            <p>Show Timings: 10 AM, 1 PM, 4 PM, 7 PM</p>
        </body>
        </html>
    `);
});

// Q2. Get all movies
app.get("/movies", (req, res) => {
    res.status(200).json(movies);
});

// Q2. Get available movies
// Keep this route before /movies/:id
app.get("/movies/available", (req, res) => {
    const availableMovies = movies.filter(
        movie => movie.seatsAvailable > 0
    );

    res.status(200).json(availableMovies);
});

// Q2. Get movie by ID
app.get("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
});

// Q3. Add a new movie
app.post("/movies", (req, res) => {
    const {
        id,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    } = req.body;

    // Check missing fields
    if (
        id === undefined ||
        !title ||
        !language ||
        !genre ||
        ticketPrice === undefined ||
        seatsAvailable === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Validate ticket price
    if (
        typeof ticketPrice !== "number" ||
        !Number.isFinite(ticketPrice) ||
        ticketPrice <= 0
    ) {
        return res.status(400).json({
            message: "Ticket price must be a positive number"
        });
    }

    // Validate ID and seats
    if (
        !Number.isInteger(id) ||
        !Number.isInteger(seatsAvailable) ||
        seatsAvailable < 0
    ) {
        return res.status(400).json({
            message: "Invalid ID or seatsAvailable"
        });
    }

    // Check duplicate ID
    const existingMovie = movies.find(
        movie => movie.id === id
    );

    if (existingMovie) {
        return res.status(409).json({
            message: "Movie ID already exists"
        });
    }

    const newMovie = {
        id,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    };

    movies.push(newMovie);

    res.status(201).json({
        message: "Movie added successfully",
        movie: newMovie
    });
});

// Q3. Update movie
app.put("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const {
        id: ignoredId,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    } = req.body;

    if (
        ticketPrice !== undefined &&
        (typeof ticketPrice !== "number" ||
        !Number.isFinite(ticketPrice) ||
        ticketPrice <= 0)
    ) {
        return res.status(400).json({
            message: "Invalid ticket price"
        });
    }

    if (
        seatsAvailable !== undefined &&
        (!Number.isInteger(seatsAvailable) ||
        seatsAvailable < 0)
    ) {
        return res.status(400).json({
            message: "Invalid seatsAvailable"
        });
    }

    if (title !== undefined) movie.title = title;
    if (language !== undefined) movie.language = language;
    if (genre !== undefined) movie.genre = genre;
    if (ticketPrice !== undefined) movie.ticketPrice = ticketPrice;
    if (seatsAvailable !== undefined) {
        movie.seatsAvailable = seatsAvailable;
    }

    res.status(200).json({
        message: "Movie updated successfully",
        movie
    });
});

// Q3. Delete movie
app.delete("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = movies.findIndex(
        movie => movie.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const deletedMovie = movies.splice(index, 1);

    res.status(200).json({
        message: "Movie deleted successfully",
        movie: deletedMovie[0]
    });
});

// Q4. Unknown route handling
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Q4. Error handling middleware
app.use((err, req, res, next) => {

    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(
        `Express Server running at http://localhost:${PORT}`
    );
});
