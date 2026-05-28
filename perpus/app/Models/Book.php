<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'title',
        'author',
        'isbn',
        'category',
        'copies_total',
        'copies_available',
        'cover_url',
        'description',
    ];

    public function borrowTransactions()
    {
        return $this->hasMany(BorrowTransaction::class);
    }
}
