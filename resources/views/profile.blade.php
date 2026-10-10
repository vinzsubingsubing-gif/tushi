<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Student Profile</title>

    <style>

        * {
            box-sizing: border-box;
        }

        /* BODY */

        body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #eef2ff;
            color: #333;
        }


        /* NAVIGATION */

        nav {
            background: #4f46e5;
            padding: 18px;
            text-align: center;

            border-bottom: 4px solid #312e81;

            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        }

        nav a {
            display: inline-block;

            color: white;

            text-decoration: none;

            font-weight: bold;

            padding: 10px 18px;

            margin: 0 5px;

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

            padding: 40px;

            background: white;

            border: 3px solid #4f46e5;

            border-radius: 20px;

            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }


        /* PROFILE HEADER */

        .profile-header {
            text-align: center;

            margin-bottom: 30px;
        }


        /* PROFILE ICON */

        .profile-icon {
            width: 100px;
            height: 100px;

            margin: 0 auto 15px;

            display: flex;

            align-items: center;

            justify-content: center;

            background: #4f46e5;

            border: 6px solid #c7d2fe;

            border-radius: 50%;

            font-size: 48px;

            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }


        /* TITLE */

        .profile-header h1 {
            color: #3730a3;

            margin: 10px 0;

            font-size: 32px;
        }


        .profile-header p {
            color: #6b7280;

            margin: 0;

            font-size: 16px;
        }


        /* PROFILE INFORMATION */

        .profile-card {
            background: #f8faff;

            border: 2px solid #a5b4fc;

            border-left: 8px solid #4f46e5;

            border-radius: 15px;

            padding: 25px;

            box-shadow: 0 5px 12px rgba(0, 0, 0, 0.08);
        }


        /* INFORMATION ROW */

        .info-row {
            display: flex;

            justify-content: space-between;

            align-items: center;

            background: white;

            border: 2px solid #e0e7ff;

            border-radius: 10px;

            padding: 15px 18px;

            margin-bottom: 15px;

            transition: 0.3s;
        }


        .info-row:last-child {
            margin-bottom: 0;
        }


        .info-row:hover {
            background: #eef2ff;

            border-color: #4f46e5;

            transform: translateX(5px);
        }


        /* LABEL */

        .info-label {
            color: #4f46e5;

            font-weight: bold;

            font-size: 16px;
        }


        /* VALUE */

        .info-value {
            color: #333;

            font-weight: bold;

            text-align: right;
        }


        /* BUTTONS */

        .buttons {
            text-align: center;

            margin-top: 30px;
        }


        .btn {
            display: inline-block;

            background: #4f46e5;

            color: white;

            text-decoration: none;

            padding: 12px 22px;

            margin: 5px;

            border: 2px solid #3730a3;

            border-radius: 10px;

            font-weight: bold;

            transition: 0.3s;
        }


        .btn:hover {
            background: #312e81;

            transform: translateY(-3px);

            box-shadow: 0 5px 10px rgba(0, 0, 0, 0.15);
        }


        /* MOBILE */

        @media (max-width: 600px) {

            nav a {
                display: block;

                margin: 5px;
            }

            .container {
                width: 92%;

                padding: 25px;
            }

            .info-row {
                flex-direction: column;

                align-items: flex-start;

                gap: 8px;
            }

            .info-value {
                text-align: left;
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


<!-- PROFILE CONTENT -->

<div class="container">


    <!-- HEADER -->

    <div class="profile-header">

        <div class="profile-icon">
            👤
        </div>

        <h1>
            Student Profile
        </h1>

        <p>
            Welcome to my Information
        </p>

    </div>


    <!-- INFORMATION -->

    <div class="profile-card">


        <div class="info-row">

            <span class="info-label">
                👤 Name
            </span>

            <span class="info-value">
                {{ $student['name'] }}
            </span>

        </div>


        <div class="info-row">

            <span class="info-label">
                🎓 Course
            </span>

            <span class="info-value">
                {{ $student['course'] }}
            </span>

        </div>


        <div class="info-row">

            <span class="info-label">
                📅 Year Level
            </span>

            <span class="info-value">
                {{ $student['year'] }}
            </span>

        </div>


    </div>


    <!-- BUTTONS -->

    <div class="buttons">

        <a class="btn"
           href="{{ route('home') }}">
            🏠 Home
        </a>

        <a class="btn"
           href="{{ route('subjects') }}">
            📚 Subjects
        </a>

    </div>


</div>


</body>

</html>