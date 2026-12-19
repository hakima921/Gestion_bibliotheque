<?php

namespace App\DTOs\Livre;

class CreateLivreDTO
{
    public function __construct(
        public readonly string $titre,
        public readonly string $auteur,
        public readonly float $prix,
        public readonly int $quantite
    ) {}

    public function toArray(): array
    {
        return [
            'titre'    => $this->titre,
            'auteur'   => $this->auteur,
            'prix'     => $this->prix,
            'quantite' => $this->quantite,
        ];
    }
}