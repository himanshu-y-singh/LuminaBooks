package handlers

import (
	"book-store-api/internal/repository"
	"strings"

	"github.com/gofiber/fiber/v2"
)

type OrderHandler struct {
	repo *repository.OrderRepository
}

func NewOrderHandler(repo *repository.OrderRepository) *OrderHandler {
	return &OrderHandler{repo: repo}
}

type CreateOrderRequest struct {
	BookID   uint `json:"book_id"`
	Quantity int  `json:"quantity"`
}

func (h *OrderHandler) CreateOrder(c *fiber.Ctx) error {
	var req CreateOrderRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request payload",
		})
	}

	if req.Quantity <= 0 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Quantity must be greater than 0",
		})
	}

	order, err := h.repo.CreateOrder(req.BookID, req.Quantity)
	if err != nil {
		if strings.Contains(err.Error(), "Insufficient stock") {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to process order",
		})
	}

	return c.Status(fiber.StatusCreated).JSON(order)
}
