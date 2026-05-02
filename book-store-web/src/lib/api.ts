export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  price: number;
  stock: number;
  cover_url: string;
}

export interface OrderResponse {
  id: number;
  book_id: number;
  quantity: number;
  total_price: number;
  status: string;
}

const getBaseUrl = () => {
  if (typeof window === 'undefined') {
    // Server-side fetching
    return process.env.API_INTERNAL_URL || 'http://localhost:8080/api';
  }
  // Client-side fetching
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
};

const getHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'X-API-KEY': process.env.API_KEY || 'lumina_secret_key_123',
  };
};

export async function fetchBooks(searchQuery: string = ''): Promise<Book[]> {
  const url = `${getBaseUrl()}/books${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}`;
  const res = await fetch(url, {
    headers: getHeaders(),
    cache: 'no-store', // Real-time
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch books');
  }
  
  return res.json();
}

export async function fetchBookById(id: string): Promise<Book> {
  const url = `${getBaseUrl()}/books/${id}`;
  const res = await fetch(url, {
    headers: getHeaders(),
    cache: 'no-store',
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch book details');
  }
  
  return res.json();
}

export async function createOrder(bookId: number, quantity: number): Promise<OrderResponse> {
  const url = `${getBaseUrl()}/orders`;
  const res = await fetch(url, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      book_id: bookId,
      quantity,
    }),
  });
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to complete purchase');
  }
  
  return res.json();
}
