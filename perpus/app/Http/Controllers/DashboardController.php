<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Member;
use App\Models\BorrowTransaction;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        // Calculate Statistics
        $totalBooks = Book::sum('copies_total');
        $availableBooks = Book::sum('copies_available');
        $borrowedBooks = BorrowTransaction::whereNull('returned_at')->count();
        $overdueBooks = BorrowTransaction::where('status', 'Overdue')->whereNull('returned_at')->count();

        // Get Recent Transactions
        $recentTransactions = BorrowTransaction::with(['book', 'member'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'book_title' => $item->book->title,
                    'member_name' => $item->member->name,
                    'borrowed_at' => $item->borrowed_at->format('Y-m-d'),
                    'due_at' => $item->due_at->format('Y-m-d'),
                    'returned_at' => $item->returned_at ? $item->returned_at->format('Y-m-d') : null,
                    'status' => $item->status,
                ];
            });

        // Get Category Distribution for simple analytics
        $categories = Book::select('category')
            ->selectRaw('count(*) as count')
            ->groupBy('category')
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_books' => $totalBooks,
                'available_books' => $availableBooks,
                'borrowed_books' => $borrowedBooks,
                'overdue_books' => $overdueBooks,
            ],
            'recent_transactions' => $recentTransactions,
            'categories' => $categories,
        ]);
    }
}
