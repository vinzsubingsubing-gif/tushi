<!DOCTYPE html>
<html>
<head>
    <title>Student App</title>

    <style>
        body {
            font-family: Arial;
            background: #eef2ff;
            text-align: center;
            padding: 60px;
        }

        .box {
            background: white;
            padding: 40px;
            max-width: 600px;
            margin: auto;
            border-radius: 15px;
        }

        a {
            display: inline-block;
            margin: 8px;
            padding: 10px 15px;
            background: #4f46e5;
            color: white;
            text-decoration: none;
            border-radius: 8px;
        }
    </style>
</head>

<body>

<div class="box">

    <h1>🎓 Student App</h1>

    <p>WELL COME  TO  MOBILE LEGEND BANG BANG</p>

    <a href="{{ route('profile') }}">
        👤 My Profile
    </a>

    <a href="{{ route('subjects') }}">
        📚 Subjects
    </a>

    <a href="{{ route('about') }}">
        ℹ️ About
    </a>

</div>

</body>
</html>