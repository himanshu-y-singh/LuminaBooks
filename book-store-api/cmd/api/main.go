package main

import (
	"book-store-api/internal/handlers"
	"book-store-api/internal/models"
	"book-store-api/internal/repository"
	"fmt"
	"log"
	"os"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/joho/godotenv"
	"github.com/redis/go-redis/v9"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	dsn := fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?charset=utf8mb4&parseTime=True&loc=Local",
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_HOST"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_NAME"),
	)
	
	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database. \n", err)
	}

	db.AutoMigrate(&models.Book{}, &models.Order{})

	var rdb *redis.Client
	redisAddr := os.Getenv("REDIS_ADDR")
	if redisAddr != "" {
		rdb = redis.NewClient(&redis.Options{
			Addr: redisAddr,
		})
	} else {
		log.Println("REDIS_ADDR not set, caching disabled")
	}

	app := fiber.New()
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowHeaders: "Origin, Content-Type, Accept, X-API-KEY",
	}))

	// API Key Middleware
	app.Use(func(c *fiber.Ctx) error {
		apiKey := c.Get("X-API-KEY")
		expectedKey := os.Getenv("API_KEY")
		
		// Allow simple health check bypass
		if c.Path() == "/health" {
			return c.Next()
		}

		if expectedKey != "" && apiKey != expectedKey {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "Unauthorized",
			})
		}
		return c.Next()
	})

	app.Get("/health", func(c *fiber.Ctx) error {
		return c.SendString("OK")
	})

	bookRepo := repository.NewBookRepository(db, rdb)
	orderRepo := repository.NewOrderRepository(db)

	bookHandler := handlers.NewBookHandler(bookRepo)
	orderHandler := handlers.NewOrderHandler(orderRepo)

	api := app.Group("/api")
	api.Get("/books", bookHandler.GetBooks)
	api.Get("/books/:id", bookHandler.GetBook)
	api.Post("/orders", orderHandler.CreateOrder)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Fatal(app.Listen(":" + port))
}
