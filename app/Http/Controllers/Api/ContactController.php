<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        ContactMessage::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Message reçu avec succès',
        ], 201);
    }
    public function adminIndex()
    {
        $messages = ContactMessage::orderBy('created_at', 'desc')->get();

        return response()->json([
        'success' => true,
        'data' => $messages,
        ]);
    }
}