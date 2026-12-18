<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\LivreService;

class LivreController extends Controller
{
    public function __construct(
        private LivreService $livreService
    ) {}
}