
// Select database
db = db.getSiblingDB("cinemaDB")

// Initial setup
db.movies.insertMany([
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
    },
    {
        id: 4,
        title: "Dark Alley",
        language: "English",
        genre: "Thriller",
        ticketPrice: 220,
        seatsAvailable: 10
    },
    {
        id: 5,
        title: "Gaon Ki Kahani",
        language: "Hindi",
        genre: "Drama",
        ticketPrice: 150,
        seatsAvailable: 30
    },
    {
        id: 6,
        title: "Jungle Quest",
        language: "English",
        genre: "Adventure",
        ticketPrice: 230,
        seatsAvailable: 0
    }
]);

// Q5. New release
// Insert new movie
db.movies.insertOne({
    id: 7,
    title: "Time Loop",
    language: "Hindi",
    genre: "Sci-Fi",
    ticketPrice: 210,
    seatsAvailable: 35
});

// Display all Hindi movies
db.movies.find({
    language: "Hindi"
});

// Q6. Ticket price search
// Price between 180 and 230
db.movies.find(
    {
        ticketPrice: {
            $gte: 180,
            $lte: 230
        }
    },
    {
        _id: 0,
        title: 1,
        ticketPrice: 1
    }
);

// Q7. Family shows
// Comedy and Drama with more than 20 seats
db.movies.find({
    genre: {
        $in: ["Comedy", "Drama"]
    },
    seatsAvailable: {
        $gt: 20
    }
}).sort({
    title: 1
});

// Q8. Price revision
// Increase English movie prices by 20
db.movies.updateMany(
    {
        language: "English"
    },
    {
        $inc: {
            ticketPrice: 20
        }
    }
);

// Add blockbuster tag without duplicates
db.movies.updateOne(
    {
        id: 1
    },
    {
        $addToSet: {
            tags: "blockbuster"
        }
    }
);

// Q9. End-of-day seat update
db.movies.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                title: "Ocean World",
                language: "English",
                genre: "Adventure",
                ticketPrice: 240,
                seatsAvailable: 45
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 3
            },
            update: {
                $inc: {
                    seatsAvailable: -2
                }
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 25
            },
            update: {
                $set: {
                    ticketPrice: 260
                }
            },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: {
                seatsAvailable: 0
            }
        }
    }
]);
