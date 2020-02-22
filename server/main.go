package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"

	// "go.mongodb.org/mongo-driver/bson"
	"github.com/rs/cors"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

type ParkingSpot struct {
	Zone      string
	Latitude  float64
	Longitude float64
}

func main() {

	mux := http.NewServeMux()
	mux.HandleFunc("/", ExampleHandler1)
	mux.HandleFunc("/api", ExampleHandler)
	mux.HandleFunc("/api/spot", PostCreate)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Println("** Service Started on Port " + port + " **")
	handler := cors.Default().Handler(mux)
	if err := http.ListenAndServe(":"+port, handler); err != nil {
		log.Fatal(err)
	}
}

/**
* ExampleHandler1
**/
func ExampleHandler1(w http.ResponseWriter, r *http.Request) {
	w.Header().Add("Content-Type", "application/json")
	io.WriteString(w, `{"status":"ok"}`)
}

/**
* ExampleHandler
**/
func ExampleHandler(w http.ResponseWriter, r *http.Request) {
	clientOptions := options.Client().ApplyURI("mongodb://root:bojanmMarkomsmart322523102@104.45.77.70:27017")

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

func PostCreate(w http.ResponseWriter, r *http.Request) {
	// Declare a new Person struct.
	var p ParkingSpot

	// Try to decode the request body into the struct. If there is an error,
	// respond to the client with the error message and a 400 status code.
	err := json.NewDecoder(r.Body).Decode(&p)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Do something with the Person struct...
	fmt.Fprintf(w, "Ok ParkingSpot: %+v", p)

	clientOptions := options.Client().ApplyURI("mongodb://root:bojanmMarkomsmart322523102@104.45.77.70:27017")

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

	// Insert a single document
	insertResult, err := collection.InsertOne(context.TODO(), p)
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
