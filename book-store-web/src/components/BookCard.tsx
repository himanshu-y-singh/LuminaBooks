import Link from 'next/link';
import { Book } from '@/lib/api';

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
        <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
          {book.cover_url ? (
            <img 
              src={book.cover_url} 
              alt={book.title} 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-gray-400">
              No Cover
            </div>
          )}
          {book.stock <= 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Out of Stock
            </div>
          )}
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">{book.title}</h3>
          <p className="text-sm font-medium text-indigo-600 mb-3">{book.author}</p>
          <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">{book.description}</p>
          
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            <span className="text-2xl font-bold text-gray-900">${book.price.toFixed(2)}</span>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              book.stock > 10 ? 'bg-green-100 text-green-700' :
              book.stock > 0 ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              {book.stock > 10 ? 'In Stock' : 
               book.stock > 0 ? `Only ${book.stock} left` : 
               'Sold Out'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
