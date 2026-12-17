<?php

namespace Database\Seeders;

use App\Models\Subject;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $oliver = User::firstOrCreate(
            ['email' => 'oliver@student.test'],
            [
                'name' => 'Oliver Matiga',
                'password' => Hash::make('password'),
                'course' => 'Information Technology',
                'year_level' => '4th Year',
                'bio' => 'BSIT student from Danao City building web and mobile apps.',
            ]
        );

        $defaultSubjects = [
            [
                'code' => 'ITM110',
                'title' => 'System Administration and Maintenance',
                'instructor' => 'TBA',
                'schedule' => 'Mon / Wed 9:00 AM - 10:30 AM',
                'units' => 3,
                'status' => 'enrolled',
                'notes' => 'Virtual machines, Linux & Windows server administration.',
            ],
            [
                'code' => 'FREE ELECT104',
                'title' => 'Integrative Programming and Technologies 2',
                'instructor' => 'TBA',
                'schedule' => 'Tue / Thu 1:00 PM - 2:30 PM',
                'units' => 3,
                'status' => 'enrolled',
                'notes' => 'React Native (Expo) mobile app integrated with Laravel Sanctum API.',
            ],
            [
                'code' => 'ITM112',
                'title' => 'Information Assurance and Security 2',
                'instructor' => 'TBA',
                'schedule' => 'Mon / Wed 1:00 PM - 2:30 PM',
                'units' => 3,
                'status' => 'enrolled',
                'notes' => 'Security controls, API authentication, and vulnerability testing.',
            ],
            [
                'code' => 'SOC.SCI',
                'title' => 'Social Science & Philippine Constitution',
                'instructor' => 'TBA',
                'schedule' => 'Fri 10:00 AM - 1:00 PM',
                'units' => 3,
                'status' => 'completed',
                'notes' => 'Philippine governance and civic studies.',
            ],
        ];

        foreach ($defaultSubjects as $item) {
            Subject::firstOrCreate(
                ['user_id' => $oliver->id, 'code' => $item['code']],
                $item
            );
        }

        User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test Student',
                'password' => Hash::make('password'),
                'course' => 'Information Technology',
                'year_level' => '4th Year',
                'bio' => 'Demo student account for testing.',
            ]
        );
    }
}
