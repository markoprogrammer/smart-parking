package main

import (
	"context"
	"fmt"
    "io"
    "log"
    "net/http"
	"os"
	
	// "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
)

type ParkingSpot struct {
    zone string
    latitude float64
    longitude  float64
}

func main() {

	http.HandleFunc("/", ExampleHandler1)
    http.HandleFunc("/api", ExampleHandler)

    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    log.Println("** Service Started on Port " + port + " **")
    if err := http.ListenAndServe(":"+port, nil); err != nil {
        log.Fatal(err)
    }
}

func ExampleHandler1(w http.ResponseWriter, r *http.Request) {
    w.Header().Add("Content-Type", "application/json")
    io.WriteString(w, `{"status":"ok"}`)
}

func ExampleHandler(w http.ResponseWriter, r *http.Request) {
	clientOptions := options.Client().ApplyURI("mongodb://root:rootpassword@mongo:27017")
	
	// Connect to MongoDB
	client, err := mongo.Connect(context.TODO(), clientOptions)
	if err != nil {
		log.Fatal(err)
	}
		
	// Check the connection
	err = client.Ping(context.TODO(), nil)
	if err != nil {
		log.Fatal(err)
	}
		
	fmt.Println("Connected to MongoDB!")

	// Get a handle for your collection
	collection := client.Database("smartparking").Collection("parkingspot")

	// Some dummy data to add to the Database
	testData := ParkingSpot{"red", 44.4444, 48.8888}
	
	// Insert a single document
	insertResult, err := collection.InsertOne(context.TODO(), testData)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("Inserted a single document: ", insertResult.InsertedID)


	// Close the connection once no longer needed
	err = client.Disconnect(context.TODO())

	if err != nil {
		log.Fatal(err)
	} else {
		fmt.Println("Connection to MongoDB closed.")
	}
    w.Header().Add("Content-Type", "application/json")
    io.WriteString(w, `{"statusMongo":"ok"}`)
}