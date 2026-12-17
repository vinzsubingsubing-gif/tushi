<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Subject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SubjectApiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $query = $user->subjects()->latest();

        if ($request->filled('status') && in_array($request->status, ['enrolled', 'completed', 'dropped'], true)) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $term = trim((string) $request->search);
            $query->where(function ($q) use ($term) {
                $q->where('code', 'like', "%{$term}%")
                    ->orWhere('title', 'like', "%{$term}%")
                    ->orWhere('instructor', 'like', "%{$term}%");
            });
        }

        $subjects = $query->get();
        $all = $user->subjects()->get();

        return response()->json([
            'data' => $subjects,
            'meta' => [
                'total' => $all->count(),
                'enrolled' => $all->where('status', 'enrolled')->count(),
                'completed' => $all->where('status', 'completed')->count(),
                'dropped' => $all->where('status', 'dropped')->count(),
                'total_units' => (int) $all->where('status', '!=', 'dropped')->sum('units'),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:30'],
            'title' => ['required', 'string', 'max:150'],
            'instructor' => ['nullable', 'string', 'max:100'],
            'schedule' => ['nullable', 'string', 'max:100'],
            'units' => ['nullable', 'integer', 'min:1', 'max:12'],
            'status' => ['nullable', 'in:enrolled,completed,dropped'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $subject = $request->user()->subjects()->create([
            'code' => strtoupper(trim($validated['code'])),
            'title' => trim($validated['title']),
            'instructor' => $validated['instructor'] ?? null,
            'schedule' => $validated['schedule'] ?? null,
            'units' => $validated['units'] ?? 3,
            'status' => $validated['status'] ?? 'enrolled',
            'notes' => $validated['notes'] ?? null,
        ]);

        return response()->json([
            'message' => 'Subject added successfully.',
            'data' => $subject,
        ], 201);
    }

    public function show(Request $request, Subject $subject): JsonResponse
    {
        if ($subject->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden. You do not own this subject.'], 403);
        }

        return response()->json([
            'data' => $subject,
        ]);
    }

    public function update(Request $request, Subject $subject): JsonResponse
    {
        if ($subject->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden. You do not own this subject.'], 403);
        }

        $validated = $request->validate([
            'code' => ['sometimes', 'required', 'string', 'max:30'],
            'title' => ['sometimes', 'required', 'string', 'max:150'],
            'instructor' => ['nullable', 'string', 'max:100'],
            'schedule' => ['nullable', 'string', 'max:100'],
            'units' => ['sometimes', 'integer', 'min:1', 'max:12'],
            'status' => ['sometimes', 'in:enrolled,completed,dropped'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        if (isset($validated['code'])) {
            $validated['code'] = strtoupper(trim($validated['code']));
        }
        if (isset($validated['title'])) {
            $validated['title'] = trim($validated['title']);
        }

        $subject->update($validated);

        return response()->json([
            'message' => 'Subject updated successfully.',
            'data' => $subject->fresh(),
        ]);
    }

    public function destroy(Request $request, Subject $subject): JsonResponse
    {
        if ($subject->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Forbidden. You do not own this subject.'], 403);
        }

        $subject->delete();

        return response()->json([
            'message' => 'Subject deleted successfully.',
        ]);
    }
}
