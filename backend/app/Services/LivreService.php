<?php

namespace App\Services;

use App\DTOs\Livre\CreateLivreDTO;
use App\Models\Livre;

class LivreService
{
    public function getAll()
    {
        return Livre::all();
    }

    public function getById(int $id): Livre
    {
        return Livre::findOrFail($id);
    }

    public function create(CreateLivreDTO $dto): Livre
    {
        return Livre::create($dto->toArray());
    }
}