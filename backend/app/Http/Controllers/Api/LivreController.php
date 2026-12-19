<?php

namespace App\Http\Controllers\Api;

use App\DTOs\Livre\CreateLivreDTO;
use App\DTOs\Livre\UpdateLivreDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Livre\StoreLivreRequest;
use App\Http\Requests\Livre\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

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

    public function update(UpdateLivreRequest $request, int $id): JsonResponse
    {
        $data = $request->validated();

        $dto = new UpdateLivreDTO(
            titre: $data['titre'] ?? null,
            auteur: $data['auteur'] ?? null,
            prix: isset($data['prix']) ? (float) $data['prix'] : null,
            quantite: isset($data['quantite']) ? (int) $data['quantite'] : null
        );

        $livre = $this->livreService->update($id, $dto);

        return (new LivreResource($livre))->response();
    }

    public function destroy(int $id): Response
    {
        $this->livreService->delete($id);

        return response()->noContent();
    }
}