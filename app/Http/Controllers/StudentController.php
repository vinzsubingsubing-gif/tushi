<?php

namespace App\Http\Controllers;

class StudentController extends Controller
{
    public function home()
    {
        return view('home');
    }

    public function profile()
    {
        $student = [
            'name' => 'Oliver Matiga',
            'course' => 'Information Technology',
            'year' => '4th Year',
        ];

        return view('profile', compact('student'));
    }

    public function subjects()
    {
        $subjects = [
            'ITM110 SYSTEM ADMINISTRATION',
            'FREE ELECT104',
            'ITM112',
            'SOC.SCI',
        ];

        return view('subjects', compact('subjects'));
    }

    public function about()
    {
        return view('about');
    }
}