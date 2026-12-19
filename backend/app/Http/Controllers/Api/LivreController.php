<?php

namespace App\Http\Controllers\Api;

use App\DTOs\Livre\CreateLivreDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Livre\StoreLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;
use Illuminate\Http\JsonResponse;

class LivreController extends Controller
{
    public function __construct(
        private LivreService $livreService
    ) {}

    public function index(): JsonResponse
    {
        $livres = $this->livreService->getAll();

        return LivreResource::collection($livres)->response();
    }

    public function show(int $id): JsonResponse
    {
        $livre = $this->livreService->getById($id);

        return (new LivreResource($livre))->response();
    }

    public function store(StoreLivreRequest $request): JsonResponse
    {
        $data = $request->validated();

        $dto = new CreateLivreDTO(
            titre: $data['titre'],
            auteur: $data['auteur'],
            prix: (float) $data['prix'],
            quantite: (int) $data['quantite']
        );

        $livre = $this->livreService->create($dto);

        return (new LivreResource($livre))
            ->response()->setStatusCode(201);
    }
}