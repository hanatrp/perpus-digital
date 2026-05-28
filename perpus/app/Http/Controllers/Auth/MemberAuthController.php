<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Member;
use App\Models\BorrowTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberAuthController extends Controller
{
    /**
     * Show the member login form.
     */
    public function showLoginForm()
    {
        return Inertia::render('Auth/MemberLogin');
    }

    /**
     * Authenticate the member via email.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $member = Member::where('email', $request->email)->first();

        if (!$member) {
            return back()->withErrors([
                'email' => 'This email address is not registered as a library member.',
            ]);
        }

        if ($member->status === 'Suspended') {
            return back()->withErrors([
                'email' => 'Your member account is suspended. Please contact the librarian.',
            ]);
        }

        // Store member session details
        session([
            'member_id' => $member->id,
            'member_name' => $member->name,
            'member_type' => $member->type,
        ]);

        return redirect()->route('member.dashboard')->with('success', 'Logged in successfully.');
    }

    /**
     * Display the member's dashboard with active & history borrow transactions.
     */
    public function dashboard()
    {
        $memberId = session('member_id');
        
        if (!$memberId) {
            return redirect()->route('member.login');
        }

        $member = Member::findOrFail($memberId);

        $transactions = BorrowTransaction::where('member_id', $memberId)
            ->with('book')
            ->orderBy('borrowed_at', 'desc')
            ->get();

        return Inertia::render('Member/Dashboard', [
            'member' => $member,
            'transactions' => $transactions,
        ]);
    }

    /**
     * Log the member out.
     */
    public function logout(Request $request)
    {
        $request->session()->forget(['member_id', 'member_name', 'member_type']);
        return redirect()->route('catalog')->with('success', 'Logged out successfully.');
    }
}
