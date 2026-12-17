<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'user' => $user,
            'stats' => $this->buildStats($user),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'course' => ['required', 'string', 'max:120'],
            'year_level' => ['required', 'string', 'max:50'],
            'bio' => ['nullable', 'string', 'max:500'],
        ]);

        $user = $request->user();
        $user->update($validated);

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => $user->fresh(),
            'stats' => $this->buildStats($user),
        ]);
    }

    private function buildStats($user): array
    {
        $subjects = $user->subjects()->get();

        return [
            'total_subjects' => $subjects->count(),
            'enrolled' => $subjects->where('status', 'enrolled')->count(),
            'completed' => $subjects->where('status', 'completed')->count(),
            'dropped' => $subjects->where('status', 'dropped')->count(),
            'total_units' => (int) $subjects->where('status', '!=', 'dropped')->sum('units'),
        ];
    }
}
