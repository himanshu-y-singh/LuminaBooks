AIM: 
To create a fullstack application lumina books 

docker exec -i mysql-db mysql -uroot -phimagbg < book-store-api/database/schema.sql && docker exec -i mysql-db mysql -uroot -phimagbg < book-store-api/database/seed.sql

go run cmd/api/main.go

npm run dev