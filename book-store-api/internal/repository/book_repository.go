package repository

import (
	"book-store-api/internal/models"
	"context"
	"encoding/json"
	"fmt"
	"time"

	"github.com/redis/go-redis/v9"
	"gorm.io/gorm"
)

type BookRepository struct {
	db    *gorm.DB
	redis *redis.Client
}

func NewBookRepository(db *gorm.DB, redisClient *redis.Client) *BookRepository {
	return &BookRepository{db: db, redis: redisClient}
}

func (r *BookRepository) FindAll(search string) ([]models.Book, error) {
	var books []models.Book
	
	// Try cache if no search string
	cacheKey := "books:all"
	if search == "" && r.redis != nil {
		val, err := r.redis.Get(context.Background(), cacheKey).Result()
		if err == nil {
			err = json.Unmarshal([]byte(val), &books)
			if err == nil {
				return books, nil
			}
		}
	}

	query := r.db.Model(&models.Book{})
	if search != "" {
		searchPattern := "%" + search + "%"
		query = query.Where("title LIKE ? OR author LIKE ? OR description LIKE ?", searchPattern, searchPattern, searchPattern)
	}

	if err := query.Find(&books).Error; err != nil {
		return nil, err
	}

	// Update cache
	if search == "" && r.redis != nil {
		data, err := json.Marshal(books)
		if err == nil {
			r.redis.Set(context.Background(), cacheKey, data, 5*time.Minute)
		}
	}

	return books, nil
}

func (r *BookRepository) FindByID(id uint) (*models.Book, error) {
	var book models.Book
	
	cacheKey := fmt.Sprintf("book:%d", id)
	if r.redis != nil {
		val, err := r.redis.Get(context.Background(), cacheKey).Result()
		if err == nil {
			err = json.Unmarshal([]byte(val), &book)
			if err == nil {
				return &book, nil
			}
		}
	}

	if err := r.db.First(&book, id).Error; err != nil {
		return nil, err
	}

	if r.redis != nil {
		data, err := json.Marshal(book)
		if err == nil {
			r.redis.Set(context.Background(), cacheKey, data, 5*time.Minute)
		}
	}

	return &book, nil
}
