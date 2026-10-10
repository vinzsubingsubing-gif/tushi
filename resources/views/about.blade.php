<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>About | Student App</title>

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
            width: 85%;
            max-width: 800px;

            margin: 50px auto;

            padding: 40px;

            background: white;

            border: 3px solid #4f46e5;

            border-radius: 20px;

            box-shadow:
                0 8px 20px rgba(0, 0, 0, 0.15);
        }


        /* TITLE */

        h1 {
            text-align: center;

            color: #3730a3;

            font-size: 32px;

            border-bottom: 2px solid #c7d2fe;

            padding-bottom: 20px;

            margin-bottom: 30px;
        }


        /* ABOUT CARD */

        .about-card {
            background: #f8faff;

            border: 2px solid #a5b4fc;

            border-left: 8px solid #4f46e5;

            border-radius: 15px;

            padding: 25px;

            line-height: 1.7;

            margin-bottom: 30px;
        }

        .about-card p {
            font-size: 17px;

            margin: 10px 0;
        }


        /* TECHNOLOGIES */

        h2 {
            color: #4f46e5;

            margin-bottom: 20px;
        }


        .technology-list {
            display: grid;

            grid-template-columns: repeat(2, 1fr);

            gap: 15px;

            padding: 0;

            margin: 0;

            list-style: none;
        }


        .technology {
            background: #f5f7ff;

            border: 2px solid #c7d2fe;

            border-radius: 12px;

            padding: 18px;

            text-align: center;

            font-weight: bold;

            color: #312e81;

            transition: 0.3s;
        }


        .technology:hover {
            background: #e0e7ff;

            border-color: #4f46e5;

            transform: translateY(-4px);

            box-shadow:
                0 5px 12px rgba(0, 0, 0, 0.12);
        }


        /* BUTTON */

        .button-container {
            text-align: center;

            margin-top: 30px;
        }


        .btn {
            display: inline-block;

            background: #4f46e5;

            color: white;

            text-decoration: none;

            padding: 12px 22px;

            border: 2px solid #3730a3;

            border-radius: 10px;

            font-weight: bold;

            transition: 0.3s;
        }


        .btn:hover {
            background: #312e81;

            transform: translateY(-3px);

            box-shadow:
                0 5px 10px rgba(0, 0, 0, 0.15);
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

                margin-top: 30px;
            }

            .technology-list {
                grid-template-columns: 1fr;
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


    <!-- TITLE -->

    <h1>
        ℹ️ About This App
    </h1>


    <!-- ABOUT -->

    <div class="about-card">

        <p>
            Welcome to my <strong>Student App!</strong>
        </p>

        <p>
            my personal background 
        </p>

        <p>
            My name is oliver matiga from quisol danao city i want be a super hero
        </p>

    </div>


    <!-- TECHNOLOGIES -->

    <h2>
        🚀 Technologies Used
    </h2>


    <ul class="technology-list">

        <li class="technology">
            🅻 LaraveL 13
        </li>

        <li class="technology">
            🐘 PHP
        </li>

        <li class="technology">
            📄 Blade
        </li>

        <li class="technology">
            🌐 HTML
        </li>

        <li class="technology">
                REACT NATIVE
        </li>

         <li class="technology">
                POLITICS
        </li>

    </ul>


    <!-- BUTTON -->

    <div class="button-container">

        <a class="btn"
           href="{{ route('home') }}">
            🏠 Back Home
        </a>

    </div>


</div>


</body>

</html>