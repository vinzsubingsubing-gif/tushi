<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About | StudentSync</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #eef2ff; color: #333; }
        nav { background: #4f46e5; padding: 18px; text-align: center; border-bottom: 4px solid #312e81; box-shadow: 0 3px 10px rgba(0,0,0,0.2); }
        nav a { display: inline-block; color: white; text-decoration: none; font-weight: bold; padding: 10px 18px; margin: 0 5px; border-radius: 8px; }
        nav a:hover { background: #312e81; }
        .container { width: 85%; max-width: 800px; margin: 50px auto; padding: 40px; background: white; border: 3px solid #4f46e5; border-radius: 20px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); }
        h1 { text-align: center; color: #3730a3; font-size: 32px; border-bottom: 2px solid #c7d2fe; padding-bottom: 20px; margin-bottom: 30px; }
        .about-card { background: #f8faff; border: 2px solid #a5b4fc; border-left: 8px solid #4f46e5; border-radius: 15px; padding: 25px; line-height: 1.7; margin-bottom: 30px; }
        h2 { color: #4f46e5; margin-bottom: 20px; }
        .technology-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; padding: 0; margin: 0; list-style: none; }
        .technology { background: #f5f7ff; border: 2px solid #c7d2fe; border-radius: 12px; padding: 18px; text-align: center; font-weight: bold; color: #312e81; }
        .button-container { text-align: center; margin-top: 30px; }
        .btn { display: inline-block; background: #4f46e5; color: white; text-decoration: none; padding: 12px 22px; border: 2px solid #3730a3; border-radius: 10px; font-weight: bold; }
        @media (max-width: 600px) {
            nav a { display: block; margin: 5px; }
            .container { width: 92%; padding: 25px; margin-top: 30px; }
            .technology-list { grid-template-columns: 1fr; }
            .btn { display: block; }
        }
    </style>
</head>
<body>
<nav>
    <a href="{{ route('home') }}">Home</a>
    <a href="{{ route('profile') }}">Profile</a>
    <a href="{{ route('subjects') }}">Subjects</a>
    <a href="{{ route('about') }}">About</a>
</nav>
<div class="container">
    <h1>About StudentSync</h1>
    <div class="about-card">
        <p>Welcome to <strong>StudentSync</strong> — a full-stack Laravel 13 and React Native (Expo) companion project for <strong>Free Elec. 104 - Integrative Programming and Technologies 2</strong>.</p>
        <p>Students can manage their profile and enrolled subjects directly from their mobile device with real-time database synchronization powered by Laravel Sanctum.</p>
    </div>
    <h2>Technologies Used</h2>
    <ul class="technology-list">
        <li class="technology">Laravel 13 &amp; PHP</li>
        <li class="technology">Laravel Sanctum API Auth</li>
        <li class="technology">React Native (Expo)</li>
        <li class="technology">SQLite / MySQL Database</li>
    </ul>
    <div class="button-container">
        <a class="btn" href="{{ route('home') }}">Back Home</a>
    </div>
</div>
</body>
</html>
