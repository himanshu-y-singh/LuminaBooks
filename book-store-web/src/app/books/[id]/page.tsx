import { fetchBookById } from '@/lib/api';
import CheckoutForm from '@/components/CheckoutForm';
import Link from 'next/link';

export default async function BookDetail({ params }: { params: { id: string } }) {
  let book = null;
  let error = null;

  try {
    book = await fetchBookById(params.id);
  } catch (err: any) {
    error = err.message || 'Book not found';
  }

  if (error || !book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Book Not Found</h2>
        <p className="text-gray-500 mb-8">{error}</p>
        <Link href="/" className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-gray-500 hover:text-indigo-600 transition-colors font-medium">
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Catalog
        </Link>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Cover Image */}
          <div className="lg:col-span-5 bg-gray-50 relative min-h-[400px] lg:min-h-full flex items-center justify-center p-8">
            {book.cover_url ? (
              <img 
                src={book.cover_url} 
                alt={book.title} 
                className="max-w-full max-h-[600px] object-contain shadow-2xl rounded-lg"
              />
            ) : (
              <div className="text-gray-400 font-medium">No Cover Available</div>
            )}
            {book.stock <= 0 && (
              <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-2 rounded-full font-bold uppercase tracking-wide shadow-md">
                Out of Stock
              </div>
            )}
          </div>

          {/* Book Details */}
          <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col">
            <div className="mb-8">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                {book.title}
              </h1>
              <p className="text-2xl text-indigo-600 font-medium mb-6">
                By {book.author}
              </p>
              
              <div className="prose prose-lg text-gray-600 mb-8 max-w-none">
                <p className="leading-relaxed">{book.description}</p>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-gray-100">
              <CheckoutForm 
                bookId={book.id} 
                price={book.price} 
                stock={book.stock} 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
