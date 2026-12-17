<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudentSync</title>
    <style>
        * { box-sizing: border-box; }
        body { font-family: Arial, Helvetica, sans-serif; background: #eef2ff; text-align: center; padding: 60px 20px; margin: 0; color: #333; }
        .box { background: white; padding: 40px; max-width: 620px; margin: auto; border-radius: 18px; border: 3px solid #4f46e5; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12); }
        h1 { color: #3730a3; margin-top: 0; }
        p { color: #4b5563; line-height: 1.6; }
        .badge { display: inline-block; background: #e0e7ff; color: #3730a3; padding: 6px 14px; border-radius: 999px; font-weight: bold; font-size: 14px; margin-bottom: 18px; }
        a { display: inline-block; margin: 8px; padding: 12px 18px; background: #4f46e5; color: white; text-decoration: none; border-radius: 10px; font-weight: bold; transition: 0.2s; }
        a:hover { background: #312e81; }
    </style>
</head>
<body>
<div class="box">
    <h1>StudentSync</h1>
    <div class="badge">{{ $studentName }} &bull; {{ $subjectCount }} Subjects</div>
    <p>Laravel 13 web portal synchronized in real time with the StudentSync React Native (Expo) mobile app via Laravel Sanctum REST API.</p>
    <div>
        <a href="{{ route('profile') }}">My Profile</a>
        <a href="{{ route('subjects') }}">Subjects</a>
        <a href="{{ route('about') }}">About</a>
    </div>
</div>
</body>
</html>
