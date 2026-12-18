<?php

namespace App\DTOs\Livre;

class UpdateLivreDTO
{
    public function __construct(
        public readonly ?string $titre = null,
        public readonly ?string $auteur = null,
        public readonly ?float $prix = null,
        public readonly ?int $quantite = null
    ) {}

    public function toArray(): array
    {
        return array_filter([
            'titre'    => $this->titre,
            'auteur'   => $this->auteur,
            'prix'     => $this->prix,
            'quantite' => $this->quantite,
        ], fn ($value) => $value !== null);
    }
}