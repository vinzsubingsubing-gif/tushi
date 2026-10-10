<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Subjects</title>

    <style>

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #eef2ff;
            color: #333;
        }

        /* NAVIGATION */
        nav {
            background: #4f46e5;
            padding: 18px 30px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            border-bottom: 4px solid #312e81;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        }

        nav a {
            color: white;
            text-decoration: none;
            font-weight: bold;
            padding: 10px 16px;
            border-radius: 8px;
            transition: 0.3s;
        }

        nav a:hover {
            background: #312e81;
        }

        /* MAIN CONTAINER */
        .container {
            width: 90%;
            max-width: 750px;
            margin: 50px auto;
            background: white;
            padding: 40px;
            border: 3px solid #4f46e5;
            border-radius: 20px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        /* HEADER */
        .subjects-header {
            text-align: center;
            margin-bottom: 30px;
        }

        .subjects-header h1 {
            color: #3730a3;
            margin-bottom: 10px;
        }

        .subjects-header p {
            color: #6b7280;
        }

        /* SUBJECT CARD */
        .subject-card {
            display: flex;
            align-items: center;

            background: #f8faff;

            border: 2px solid #c7d2fe;
            border-left: 8px solid #4f46e5;

            border-radius: 12px;

            padding: 18px;

            margin-bottom: 15px;

            font-size: 17px;
            font-weight: bold;

            transition: 0.3s;
        }

        .subject-card:hover {
            transform: translateX(8px);
            background: #eef2ff;
            border-color: #4f46e5;
        }

        /* NUMBER */
        .subject-number {
            width: 40px;
            height: 40px;

            display: flex;
            align-items: center;
            justify-content: center;

            background: #4f46e5;
            color: white;

            border-radius: 50%;

            margin-right: 15px;
        }

        .subject-name {
            color: #312e81;
        }

        /* BUTTON */
        .buttons {
            text-align: center;
            margin-top: 30px;
        }

        .btn {
            display: inline-block;

            background: #4f46e5;
            color: white;

            text-decoration: none;

            padding: 12px 20px;
            margin: 5px;

            border: 2px solid #3730a3;
            border-radius: 10px;

            font-weight: bold;
            transition: 0.3s;
        }

        .btn:hover {
            background: #312e81;
            transform: translateY(-3px);
        }

        /* MOBILE */
        @media (max-width: 600px) {

            nav {
                flex-direction: column;
            }

            .container {
                width: 92%;
                padding: 25px;
            }

            .btn {
                display: block;
            }

        }

    </style>

</head>


<body>

    <!-- NAVIGATION -->

    <nav>

        <a href="{{ route('home') }}">
            🏠 Home
        </a>

        <a href="{{ route('profile') }}">
            👤 Profile
        </a>

        <a href="{{ route('subjects') }}">
            📚 Subjects
        </a>

        <a href="{{ route('about') }}">
            ℹ️ About
        </a>

    </nav>


    <!-- MAIN CONTENT -->

    <div class="container">

        <div class="subjects-header">

            <h1>📚 My Subjects</h1>

            <p>
                Here are the subjects I am currently studying.
            </p>

        </div>


        @foreach($subjects as $index => $subject)

            <div class="subject-card">

                <div class="subject-number">
                    {{ $index + 1 }}
                </div>

                <div class="subject-name">
                    📖 {{ $subject }}
                </div>

            </div>

        @endforeach


        <div class="buttons">

            <a class="btn"
               href="{{ route('home') }}">
                🏠 Home
            </a>

            <a class="btn"
               href="{{ route('profile') }}">
                👤 Profile
            </a>

        </div>

    </div>

</body>

</html>