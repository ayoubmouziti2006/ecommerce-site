<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;

class ChatbotController extends Controller
{
    public function chat(Request $request)
    {
        $message = $request->input('message', '');

        $chatbotUrl = config('services.chatbot.url') . '/chat';

        try {
            $resp = Http::post($chatbotUrl, ['message' => $message]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'chatbot service unreachable'], 500);
        }

        if ($resp->ok()) {
            return response()->json($resp->json());
        }

        return response()->json(['error' => 'chatbot error'], $resp->status());
    }
}
