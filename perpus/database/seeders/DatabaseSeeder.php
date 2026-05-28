<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Book;
use App\Models\Member;
use App\Models\BorrowTransaction;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Default Admin User
        User::updateOrCreate(
            ['email' => 'admin@library.com'],
            [
                'name' => 'Librarian Admin',
                'password' => Hash::make('password'),
            ]
        );

        // 2. Create Books
        $books = [
            [
                'title' => 'Clean Code: A Handbook of Agile Software Craftsmanship',
                'author' => 'Robert C. Martin',
                'isbn' => '978-0132350884',
                'category' => 'Computer Science',
                'copies_total' => 5,
                'copies_available' => 3,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/41xShTxONmL._SX376_BO1,204,203,200_.jpg',
                'description' => 'Even bad code can function. But if code isn\'t clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. But it doesn\'t have to be that way.',
            ],
            [
                'title' => 'The Pragmatic Programmer: Your Journey to Mastery',
                'author' => 'David Thomas & Andrew Hunt',
                'isbn' => '978-0135957059',
                'category' => 'Computer Science',
                'copies_total' => 3,
                'copies_available' => 3,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/41as+45dgXL._SX397_BO1,204,203,200_.jpg',
                'description' => 'The Pragmatic Programmer cuts through the increasing specialization and technicalities of modern software development to examine the core process—taking a requirement and producing working, maintainable code.',
            ],
            [
                'title' => 'Introduction to Algorithms',
                'author' => 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
                'isbn' => '978-0262046304',
                'category' => 'Computer Science',
                'copies_total' => 2,
                'copies_available' => 1,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/41vOepg-B1L._SX373_BO1,204,203,200_.jpg',
                'description' => 'A comprehensive update of the leading algorithms text, with new material on matchings in bipartite graphs, online algorithms, machine learning, and other topics.',
            ],
            [
                'title' => 'Design Patterns: Elements of Reusable Object-Oriented Software',
                'author' => 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
                'isbn' => '978-0201633610',
                'category' => 'Computer Science',
                'copies_total' => 3,
                'copies_available' => 2,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/51szD9HC9pL._SX395_BO1,204,203,200_.jpg',
                'description' => 'Capturing a wealth of experience about the design of object-oriented software, four top-notch designers present a catalog of simple and succinct solutions to commonly occurring design problems.',
            ],
            [
                'title' => '1984',
                'author' => 'George Orwell',
                'isbn' => '978-0451524935',
                'category' => 'Fiction',
                'copies_total' => 6,
                'copies_available' => 5,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/71kxa1-gMFL.jpg',
                'description' => 'Winston Smith toes the Party line, rewriting history to satisfy the Ministry of Truth. With each lie he writes, Winston grows to hate the Party that seeks power for its own sake and persecutes those who dare to commit thoughtcrimes.',
            ],
            [
                'title' => 'To Kill a Mockingbird',
                'author' => 'Harper Lee',
                'isbn' => '978-0446310789',
                'category' => 'Fiction',
                'copies_total' => 4,
                'copies_available' => 4,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/71FxgtfkcQL.jpg',
                'description' => 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it, To Kill A Mockingbird became both an instant bestseller and a critical success.',
            ],
            [
                'title' => 'A Brief History of Time',
                'author' => 'Stephen Hawking',
                'isbn' => '978-0553380163',
                'category' => 'Science',
                'copies_total' => 3,
                'copies_available' => 2,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/51+nBDtI51L._SX329_BO1,204,203,200_.jpg',
                'description' => 'A landmark volume in science writing by one of the great minds of our time, Stephen Hawking’s book explores the most profound questions at the heart of the cosmos.',
            ],
            [
                'title' => 'Sapiens: A Brief History of Humankind',
                'author' => 'Yuval Noah Harari',
                'isbn' => '978-0062316097',
                'category' => 'History',
                'copies_total' => 4,
                'copies_available' => 4,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL.jpg',
                'description' => 'Destined to become a modern classic, Sapiens integrates history and science to reconsider conventional narratives, connect past developments with contemporary concerns, and examine what the world will look like in the future.',
            ],
            [
                'title' => 'Calculus: Early Transcendentals',
                'author' => 'James Stewart',
                'isbn' => '978-1285741550',
                'category' => 'Mathematics',
                'copies_total' => 5,
                'copies_available' => 5,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/41GjP6rZ+1L._SX392_BO1,204,203,200_.jpg',
                'description' => 'James Stewart\'s CALCULUS: EARLY TRANSCENDENTALS texts are widely renowned for their mathematical precision and accuracy, clarity of exposition, and outstanding examples and problem sets.',
            ],
            [
                'title' => 'The Great Gatsby',
                'author' => 'F. Scott Fitzgerald',
                'isbn' => '978-0743273565',
                'category' => 'Fiction',
                'copies_total' => 3,
                'copies_available' => 2,
                'cover_url' => 'https://images-na.ssl-images-amazon.com/images/I/71FTb9adBPL.jpg',
                'description' => 'The Great Gatsby, F. Scott Fitzgerald\'s third book, stands as the supreme achievement of his career. This exemplary novel of the Jazz Age has been acclaimed by generations of readers.',
            ],
        ];

        foreach ($books as $bookData) {
            Book::updateOrCreate(['isbn' => $bookData['isbn']], $bookData);
        }

        // 3. Create Members
        $members = [
            [
                'name' => 'Prof. Sarah Jenkins',
                'email' => 's.jenkins@university.edu',
                'type' => 'Faculty',
                'status' => 'Active',
            ],
            [
                'name' => 'Dr. Michael Chang',
                'email' => 'm.chang@university.edu',
                'type' => 'Faculty',
                'status' => 'Active',
            ],
            [
                'name' => 'Aria Pratama',
                'email' => 'aria.pratama@student.edu',
                'type' => 'Student',
                'status' => 'Active',
            ],
            [
                'name' => 'Rina Wijaya',
                'email' => 'rina.wijaya@student.edu',
                'type' => 'Student',
                'status' => 'Active',
            ],
            [
                'name' => 'Kevin Henderson',
                'email' => 'kevin.h@student.edu',
                'type' => 'Student',
                'status' => 'Active',
            ],
            [
                'name' => 'Amanda Ross',
                'email' => 'amanda.ross@student.edu',
                'type' => 'Student',
                'status' => 'Suspended',
            ],
            [
                'name' => 'Budi Santoso',
                'email' => 'budi.santoso@gmail.com',
                'type' => 'External',
                'status' => 'Active',
            ],
            [
                'name' => 'Eka Putri',
                'email' => 'eka.putri@hotmail.com',
                'type' => 'External',
                'status' => 'Active',
            ],
        ];

        foreach ($members as $memberData) {
            Member::updateOrCreate(['email' => $memberData['email']], $memberData);
        }

        // 4. Create Transactions
        $book1 = Book::where('isbn', '978-0132350884')->first(); // Clean Code
        $book2 = Book::where('isbn', '978-0262046304')->first(); // Intro to Algorithms
        $book3 = Book::where('isbn', '978-0201633610')->first(); // Design Patterns
        $book4 = Book::where('isbn', '978-0553380163')->first(); // Brief History of Time
        $book5 = Book::where('isbn', '978-0743273565')->first(); // Great Gatsby
        $book6 = Book::where('isbn', '978-0451524935')->first(); // 1984

        $member1 = Member::where('email', 'aria.pratama@student.edu')->first();
        $member2 = Member::where('email', 's.jenkins@university.edu')->first();
        $member3 = Member::where('email', 'rina.wijaya@student.edu')->first();
        $member4 = Member::where('email', 'budi.santoso@gmail.com')->first();
        $member5 = Member::where('email', 'kevin.h@student.edu')->first();

        // Transaction 1: Active Borrow (Aria borrows Clean Code, not returned, due in 5 days)
        BorrowTransaction::create([
            'book_id' => $book1->id,
            'member_id' => $member1->id,
            'borrowed_at' => Carbon::now()->subDays(2),
            'due_at' => Carbon::now()->addDays(5),
            'returned_at' => null,
            'status' => 'Active',
        ]);
        // Decrement copies_available for Clean Code
        $book1->decrement('copies_available');

        // Transaction 2: Overdue Borrow (Kevin borrows Clean Code, due 3 days ago, not returned)
        BorrowTransaction::create([
            'book_id' => $book1->id,
            'member_id' => $member5->id,
            'borrowed_at' => Carbon::now()->subDays(10),
            'due_at' => Carbon::now()->subDays(3),
            'returned_at' => null,
            'status' => 'Overdue',
        ]);
        // Decrement copies_available for Clean Code
        $book1->decrement('copies_available');

        // Transaction 3: Active Borrow (Sarah borrows Intro to Algorithms, due in 10 days)
        BorrowTransaction::create([
            'book_id' => $book2->id,
            'member_id' => $member2->id,
            'borrowed_at' => Carbon::now()->subDays(1),
            'due_at' => Carbon::now()->addDays(13),
            'returned_at' => null,
            'status' => 'Active',
        ]);
        $book2->decrement('copies_available');

        // Transaction 4: Returned (Rina borrowed Great Gatsby, already returned)
        BorrowTransaction::create([
            'book_id' => $book5->id,
            'member_id' => $member3->id,
            'borrowed_at' => Carbon::now()->subDays(14),
            'due_at' => Carbon::now()->subDays(7),
            'returned_at' => Carbon::now()->subDays(8),
            'status' => 'Returned',
        ]);
        // No decrement since it is returned

        // Transaction 5: Returned (Budi borrowed Design Patterns, already returned)
        BorrowTransaction::create([
            'book_id' => $book3->id,
            'member_id' => $member4->id,
            'borrowed_at' => Carbon::now()->subDays(5),
            'due_at' => Carbon::now()->addDays(2),
            'returned_at' => Carbon::now()->subDays(1),
            'status' => 'Returned',
        ]);

        // Transaction 6: Overdue Borrow (Rina borrows Brief History of Time, due 5 days ago)
        BorrowTransaction::create([
            'book_id' => $book4->id,
            'member_id' => $member3->id,
            'borrowed_at' => Carbon::now()->subDays(12),
            'due_at' => Carbon::now()->subDays(5),
            'returned_at' => null,
            'status' => 'Overdue',
        ]);
        $book4->decrement('copies_available');

        // Transaction 7: Active Borrow (Budi borrows 1984, due in 4 days)
        BorrowTransaction::create([
            'book_id' => $book6->id,
            'member_id' => $member4->id,
            'borrowed_at' => Carbon::now()->subDays(3),
            'due_at' => Carbon::now()->addDays(4),
            'returned_at' => null,
            'status' => 'Active',
        ]);
        $book6->decrement('copies_available');
    }
}
