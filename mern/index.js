    const express = require('express')
    const app = express()
        // const port = 3000
    const port = process.env.PORT || 3000;
    const cors = require('cors')



    // middleware
    app.use(cors());
    app.use(express.json());




    app.get('/', (req, res) => {
        res.send('hello world')
    })


    const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
    const uri = "mongodb+srv://mern-book-store:NRiXvmp4tB4OIHg8@cluster0.rivcdxt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

    // Create a MongoClient with a MongoClientOptions object to set the Stable API version
    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });

    async function run() {
        try {
            // Connect the client to the server	(optional starting in v4.7)
            await client.connect();

            // create a collection document

            const bookCollections = client.db("BookInventory").collection("books");

            // insert a book to the db: post method

            app.post("/upload-book", async(req, res) => {
                const data = req.body;
                const result = await bookCollections.insertOne(data);
                res.send(result);
            })

            // get all books
            app.get("/all-books", async(req, res) => {
                    const books = await bookCollections.find();
                    const result = await books.toArray();
                    res.send(result);
                })
                // update a bookdata(patch method)
            app.patch("/book/:id", async(req, res) => {
                const id = req.params.id; // Correctly access the id from req.params
                // console.log(id);
                const updateBookData = req.body;
                const filter = { _id: new ObjectId(id) };
                const option = { upsert: true };

                const updateDoc = {
                    $set: {
                        ...updateBookData
                    }
                };
                // Update
                const result = await bookCollections.updateOne(filter, updateDoc, option);
                res.send(result);
            });
            // delete a book data

            app.delete("/book/:id", async(req, res) => {
                const id = req.params.id;
                const filter = { _id: new ObjectId(id) };
                const result = await bookCollections.deleteOne(filter);
                res.send(result);
            });

            // find by catagory
            app.get("/all-books", async(req, res) => {
                try {
                    let query = {};
                    if (req.query.category) {
                        query = { category: req.query.category };
                    }
                    const result = await bookCollections.find(query).toArray();
                    res.send(result);
                } catch (error) {
                    console.error("Error fetching books:", error);
                    res.status(500).send("Internal Server Error");
                }
            });

            //get single book  data
            app.get("/book/:id", async(req, res) => {
                const id = req.params.id;
                const filter = { _id: new ObjectId(id) };
                const result = await bookCollections.findOne(filter);
                res.send(result);

            })



            // Send a a successful connection
            await client.db("admin").command({ ping: 1 });
            console.log("Pinged your deployment. You successfully connected to MongoDB!");
        } finally {

        }
    }
    run().catch(console.dir);




    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
    });