<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Inertia\Inertia;


class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('author')->paginate();

        return inertia('posts/Index', ['posts' => Inertia::scroll(fn () => $posts)]);

    }
}
