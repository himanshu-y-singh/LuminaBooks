package repository

import (
	"book-store-api/internal/models"
	"errors"
	"fmt"

	"gorm.io/gorm"
)

type OrderRepository struct {
	db *gorm.DB
}

func NewOrderRepository(db *gorm.DB) *OrderRepository {
	return &OrderRepository{db: db}
}

func (r *OrderRepository) CreateOrder(bookID uint, quantity int) (*models.Order, error) {
	var order models.Order
	
	err := r.db.Transaction(func(tx *gorm.DB) error {
		var book models.Book
		if err := tx.First(&book, bookID).Error; err != nil {
			return err
		}

		if book.Stock < quantity {
			return errors.New(fmt.Sprintf("Insufficient stock. Only %d copies left.", book.Stock))
		}

		book.Stock -= quantity
		if err := tx.Save(&book).Error; err != nil {
			return err
		}

		order = models.Order{
			BookID:     bookID,
			Quantity:   quantity,
			TotalPrice: float64(quantity) * book.Price,
			Status:     "completed",
		}

		if err := tx.Create(&order).Error; err != nil {
			return err
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return &order, nil
}
