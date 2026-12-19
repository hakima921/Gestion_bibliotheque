<?php

namespace App\Http\Requests\Livre;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $presence = $this->isMethod('PUT')
            ? 'required' : 'sometimes|required';

        return [
            'titre'    => $presence . '|string|max:255',
            'auteur'   => $presence . '|string|max:150',
            'prix'     => $presence . '|numeric|min:0|max:99999999.99',
            'quantite' => $presence . '|integer|min:0|max:2147483647',
        ];
    }
}