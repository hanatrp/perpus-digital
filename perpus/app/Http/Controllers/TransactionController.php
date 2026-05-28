<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Member;
use App\Models\BorrowTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class TransactionController extends Controller
{
    /**
     * Display a listing of transactions.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $transactions = BorrowTransaction::with(['book', 'member'])
            ->when($status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->when($search, function ($query, $search) {
                $query->whereHas('book', function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%");
                })->orWhereHas('member', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $books = Book::where('copies_available', '>', 0)->get(['id', 'title', 'copies_available']);
        $members = Member::where('status', 'Active')->get(['id', 'name']);

        return Inertia::render('Transactions/Index', [
            'transactions' => $transactions,
            'books' => $books,
            'members' => $members,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Checkout a book (Create Transaction).
     */
    public function checkout(Request $request)
    {
        $validated = $request->validate([
            'book_id' => 'required|exists:books,id',
            'member_id' => 'required|exists:members,id',
            'duration_days' => 'required|integer|min:1|max:30',
        ]);

        $book = Book::findOrFail($validated['book_id']);
        if ($book->copies_available <= 0) {
            return back()->withErrors(['book_id' => 'No copies of this book are currently available.']);
        }

        $member = Member::findOrFail($validated['member_id']);
        if ($member->status !== 'Active') {
            return back()->withErrors(['member_id' => 'This member\'s account is suspended.']);
        }

        BorrowTransaction::create([
            'book_id' => $book->id,
            'member_id' => $member->id,
            'borrowed_at' => Carbon::now(),
            'due_at' => Carbon::now()->addDays($validated['duration_days']),
            'status' => 'Active',
        ]);

        $book->decrement('copies_available');

        return redirect()->route('transactions.index')->with('success', 'Book checked out successfully.');
    }

    /**
     * Checkin a book (Complete Transaction).
     */
    public function checkin(Request $request, BorrowTransaction $transaction)
    {
        if ($transaction->returned_at !== null) {
            return back()->withErrors(['transaction' => 'This book has already been returned.']);
        }

        $transaction->update([
            'returned_at' => Carbon::now(),
            'status' => 'Returned',
        ]);

        $transaction->book->increment('copies_available');

        return redirect()->route('transactions.index')->with('success', 'Book returned successfully.');
    }
}
