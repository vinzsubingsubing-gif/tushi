<?php

namespace App\Http\Controllers;

use App\Models\User;

class StudentController extends Controller
{
    private function primaryStudent(): ?User
    {
        return User::where('email', 'oliver@student.test')->with('subjects')->first()
            ?? User::with('subjects')->first();
    }

    public function home()
    {
        $user = $this->primaryStudent();
        $subjectCount = $user ? $user->subjects->count() : 0;

        return view('home', [
            'studentName' => $user?->name ?? 'Oliver Matiga',
            'subjectCount' => $subjectCount,
        ]);
    }

    public function profile()
    {
        $user = $this->primaryStudent();

        $student = [
            'name' => $user?->name ?? 'Oliver Matiga',
            'email' => $user?->email ?? 'oliver@student.test',
            'course' => $user?->course ?? 'Information Technology',
            'year' => $user?->year_level ?? '4th Year',
            'bio' => $user?->bio ?? 'BSIT Student from Danao City.',
        ];

        return view('profile', compact('student'));
    }

    public function subjects()
    {
        $user = $this->primaryStudent();
        $subjects = $user ? $user->subjects()->latest()->get() : collect();

        return view('subjects', compact('subjects'));
    }

    public function about()
    {
        return view('about');
    }
}
