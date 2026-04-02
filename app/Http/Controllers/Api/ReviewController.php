<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Review;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class ReviewController extends Controller
{
    private function success($data = null, string $message = null, int $status = 200)
    {
        $payload = ['success' => true];
        if ($message !== null) $payload['message'] = $message;
        if ($data !== null) $payload['data'] = $data;
        return response()->json($payload, $status);
    }

    private function fail(string $message, int $status = 422)
    {
        return response()->json(['success' => false, 'message' => $message], $status);
    }

    // GET /api/products/{id}/reviews
    public function index($productId)
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->fail('Product not found', 404);
        }

        $reviews = Review::where('product_id', $productId)
            ->with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->get();

        $stats = [
            'count'   => $reviews->count(),
            'average' => $reviews->count() > 0 ? round($reviews->avg('rating'), 1) : 0,
            'by_rating' => $reviews->groupBy('rating')->map->count(),
        ];

        return $this->success(['reviews' => $reviews, 'stats' => $stats]);
    }

    // POST /api/products/{id}/reviews  (auth required)
    public function store(Request $request, $productId)
    {
        $product = Product::find($productId);
        if (!$product) {
            return $this->fail('Product not found', 404);
        }

        $data = $request->validate([
            'rating'  => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $userId = auth()->id();

        // Upsert: update if already reviewed, else create
        $review = Review::updateOrCreate(
            ['product_id' => $productId, 'user_id' => $userId],
            ['rating' => $data['rating'], 'comment' => $data['comment'] ?? null]
        );

        return $this->success($review->load('user:id,name'), 'Review saved', 201);
    }

    // GET /api/admin/reviews/stats  (admin only)
    public function adminStats()
    {
        // Per-rating count across all products
        $ratingDist = Review::selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->orderBy('rating')
            ->get()
            ->mapWithKeys(fn($r) => [$r->rating => $r->count]);

        // Top 10 best-rated products (min 1 review)
        $topProducts = DB::table('reviews')
            ->join('products', 'reviews.product_id', '=', 'products.id')
            ->selectRaw('products.name, ROUND(AVG(reviews.rating),2) as avg_rating, COUNT(*) as review_count')
            ->groupBy('products.id', 'products.name')
            ->having('review_count', '>=', 1)
            ->orderByDesc('avg_rating')
            ->limit(10)
            ->get();

        $total = Review::count();
        $globalAvg = $total > 0 ? round(Review::avg('rating'), 2) : 0;

        return $this->success([
            'rating_distribution' => $ratingDist,
            'top_products'        => $topProducts,
            'total_reviews'       => $total,
            'global_average'      => $globalAvg,
        ]);
    }
    public function adminIndex()
    {
        $reviews = Review::with(['user:id,name,email', 'product:id,name'])
        ->orderBy('created_at', 'desc')
        ->get();

        return $this->success($reviews);
    }
}
