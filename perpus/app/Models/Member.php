<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'name',
        'email',
        'type',
        'status',
    ];

    public function borrowTransactions()
    {
        return $this->hasMany(BorrowTransaction::class);
    }
}
