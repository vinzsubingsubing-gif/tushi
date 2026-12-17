<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile | StudentSync</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #eef2ff; color: #333; }
        nav { background: #4f46e5; padding: 18px; text-align: center; border-bottom: 4px solid #312e81; box-shadow: 0 3px 10px rgba(0,0,0,0.2); }
        nav a { display: inline-block; color: white; text-decoration: none; font-weight: bold; padding: 10px 18px; margin: 0 5px; border-radius: 8px; transition: 0.3s; }
        nav a:hover { background: #312e81; }
        .container { width: 90%; max-width: 750px; margin: 50px auto; padding: 40px; background: white; border: 3px solid #4f46e5; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
        .profile-header { text-align: center; margin-bottom: 30px; }
        .profile-header h1 { color: #3730a3; margin: 10px 0; font-size: 32px; }
        .profile-header p { color: #6b7280; margin: 0; font-size: 16px; }
        .profile-card { background: #f8faff; border: 2px solid #a5b4fc; border-left: 8px solid #4f46e5; border-radius: 15px; padding: 25px; }
        .info-row { display: flex; justify-content: space-between; align-items: center; background: white; border: 2px solid #e0e7ff; border-radius: 10px; padding: 15px 18px; margin-bottom: 15px; gap: 16px; }
        .info-row:last-child { margin-bottom: 0; }
        .info-label { color: #4f46e5; font-weight: bold; font-size: 16px; }
        .info-value { color: #333; font-weight: bold; text-align: right; }
        .buttons { text-align: center; margin-top: 30px; }
        .btn { display: inline-block; background: #4f46e5; color: white; text-decoration: none; padding: 12px 22px; margin: 5px; border: 2px solid #3730a3; border-radius: 10px; font-weight: bold; }
        .btn:hover { background: #312e81; }
        @media (max-width: 600px) {
            nav a { display: block; margin: 5px; }
            .container { width: 92%; padding: 25px; }
            .info-row { flex-direction: column; align-items: flex-start; gap: 8px; }
            .info-value { text-align: left; }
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
    <div class="profile-header">
        <h1>Student Profile</h1>
        <p>Live database profile synchronized with StudentSync Mobile</p>
    </div>
    <div class="profile-card">
        <div class="info-row"><span class="info-label">Name</span><span class="info-value">{{ $student['name'] }}</span></div>
        <div class="info-row"><span class="info-label">Email</span><span class="info-value">{{ $student['email'] }}</span></div>
        <div class="info-row"><span class="info-label">Course</span><span class="info-value">{{ $student['course'] }}</span></div>
        <div class="info-row"><span class="info-label">Year Level</span><span class="info-value">{{ $student['year'] }}</span></div>
        <div class="info-row"><span class="info-label">Bio</span><span class="info-value">{{ $student['bio'] ?: 'No bio added yet.' }}</span></div>
    </div>
    <div class="buttons">
        <a class="btn" href="{{ route('home') }}">Home</a>
        <a class="btn" href="{{ route('subjects') }}">Subjects</a>
    </div>
</div>
</body>
</html>
