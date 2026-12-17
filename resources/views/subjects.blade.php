<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subjects | StudentSync</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #eef2ff; color: #333; }
        nav { background: #4f46e5; padding: 18px 30px; display: flex; justify-content: center; align-items: center; gap: 10px; border-bottom: 4px solid #312e81; box-shadow: 0 3px 10px rgba(0,0,0,0.2); }
        nav a { color: white; text-decoration: none; font-weight: bold; padding: 10px 16px; border-radius: 8px; }
        nav a:hover { background: #312e81; }
        .container { width: 90%; max-width: 780px; margin: 50px auto; background: white; padding: 40px; border: 3px solid #4f46e5; border-radius: 20px; box-shadow: 0 8px 20px rgba(0,0,0,0.15); }
        .subjects-header { text-align: center; margin-bottom: 30px; }
        .subjects-header h1 { color: #3730a3; margin-bottom: 10px; }
        .subjects-header p { color: #6b7280; }
        .subject-card { display: flex; align-items: center; justify-content: space-between; gap: 15px; background: #f8faff; border: 2px solid #c7d2fe; border-left: 8px solid #4f46e5; border-radius: 12px; padding: 18px; margin-bottom: 15px; }
        .subject-left { display: flex; align-items: center; gap: 15px; }
        .subject-number { width: 40px; height: 40px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: #4f46e5; color: white; border-radius: 50%; font-weight: bold; }
        .subject-code { font-size: 13px; font-weight: bold; color: #4f46e5; }
        .subject-name { font-size: 17px; font-weight: bold; color: #312e81; }
        .subject-meta { font-size: 13px; color: #6b7280; margin-top: 4px; }
        .status-badge { padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: bold; text-transform: uppercase; }
        .status-enrolled { background: #dbeafe; color: #1d4ed8; }
        .status-completed { background: #dcfce7; color: #15803d; }
        .status-dropped { background: #fee2e2; color: #b91c1c; }
        .buttons { text-align: center; margin-top: 30px; }
        .btn { display: inline-block; background: #4f46e5; color: white; text-decoration: none; padding: 12px 20px; margin: 5px; border: 2px solid #3730a3; border-radius: 10px; font-weight: bold; }
        .btn:hover { background: #312e81; }
        @media (max-width: 600px) {
            nav { flex-direction: column; }
            .container { width: 92%; padding: 25px; }
            .subject-card { flex-direction: column; align-items: flex-start; }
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
    <div class="subjects-header">
        <h1>My Subjects</h1>
        <p>Changes made in the StudentSync mobile app appear here automatically.</p>
    </div>

    @forelse($subjects as $index => $subject)
        <div class="subject-card">
            <div class="subject-left">
                <div class="subject-number">{{ $index + 1 }}</div>
                <div>
                    <div class="subject-code">{{ $subject->code }} &bull; {{ $subject->units }} units</div>
                    <div class="subject-name">{{ $subject->title }}</div>
                    <div class="subject-meta">
                        {{ $subject->instructor ?: 'Instructor TBA' }} &bull; {{ $subject->schedule ?: 'Schedule TBA' }}
                    </div>
                </div>
            </div>
            <span class="status-badge status-{{ $subject->status }}">{{ $subject->status }}</span>
        </div>
    @empty
        <p style="text-align:center; color:#6b7280;">No subjects yet. Add subjects using the StudentSync mobile app or run php artisan db:seed.</p>
    @endforelse

    <div class="buttons">
        <a class="btn" href="{{ route('home') }}">Home</a>
        <a class="btn" href="{{ route('profile') }}">Profile</a>
    </div>
</div>
</body>
</html>
