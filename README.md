# smart-parking
Smart parking repository

run containers
docker-compose up --build

check healthy server:

server: http://localhost:8080

mongo connection: http://localhost:8080/api

check healthy client:

http://localhost



for prodaction we need:

1. mongo image standard from mongo:latest which runs over persitent volume and user with username and password

2. build image from server docker file with production mongo connection string in main.go (in future environment variable)

3. build image from client docker file with setup production api url from .env file

Run mongo container on standard port.

Run server on some custom port like 8080

Run frontent on 80 or some custom port.

Setup load balancer routing to have this rules:

domain.com redirect to clientaddress:80(custom container port)

domain.com/api redirect to serveraddress:8080/api(customm container port)
