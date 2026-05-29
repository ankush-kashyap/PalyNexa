<?php
session_start();
// include "db.php";

// $result = $conn->query("SELECT * FROM games");
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css" />
    <link href="https://db.onlinewebfonts.com/c/3066b11123e63381b8e2aa554b18bf32?family=Bauhaus+93+V1" rel="stylesheet"
        type="text/css" />
    <link rel="stylesheet" href="./css/style2.css">
    <title>PlayNexa</title>
</head>

<body>

    <header>

        <a href="/" class="logo">
            <img src="./images/playstation-fill.png" alt="">
        </a>
        <a href="#" class="menu"><ion-icon name="apps-outline"></ion-icon></a>
        <ul class="nav">

            <li onclick="showTrending()"><a>Trending</a></li>

            <li onclick="filterGames('playstation')">
                <a>PLAYSTATION HITS</a>
            </li>

            <li onclick="filterGames('free')">
                <a>FREE GAMES</a>
            </li>

            <li>
                <a href="#" onclick="openMyList(event)">
                    My List
                </a>
            </li>

        </ul>
        <div class="search">
            <input class="searchInput" id="searchInput" type="text" placeholder="search...">
            <ion-icon name="search-outline"></ion-icon>
        </div>

        <div class="user-menu" id="userMenu">
            <ion-icon name="person-circle-outline"></ion-icon>
            <span id="authBtn">Login</span>

            <div class="dropdown" id="dropdownMenu">
                <p id="usernameText"></p>
                <span class="close-logout" onclick="closeLogout()">×</span>
                <ion-icon name="log-out-outline"></ion-icon>
                <button onclick="logoutUser()">Logout</button>

            </div>
        </div>

        <!-- for mobile design -->
        <ul class="nav-collapse">
            <li onclick="showTrending()">
                Trending
            </li>

            <li onclick="filterGames('playstation')">
                PLAYSTATION HITS
            </li>

            <li onclick="filterGames('free')">
                FREE GAMES
            </li>

            <li onclick="openMyList(event)"><a href="mylist.php">My List</a></li>
        </ul>

    </header>

    <!-- Slider main container -->
    <div class="swiper">
        <!-- Additional required wrapper -->
        <div class="swiper-wrapper" id="gameWrapper"></div>

        <!-- If we need pagination -->
        <div class="swiper-pagination"></div>

        <section class="trending-section">

            <h2> Trending Games</h2>

            <div class="trending-container" id="trendingWrapper">

            </div>

        </section>

        <section class="playstation-section ">

            <h2> PLAYSTATION HITS </h2>

            <div class="playstation-container" id="playstationWrapper">

            </div>

        </section>


         <section class="free-section ">

            <h2> FREE GAMES </h2>

            <div class="free-container" id="freeWrapper">

            </div>

        </section>


        <!-- If we need navigation buttons -->
        <div class="swiper-button-prev"></div>
        <div class="swiper-button-next"></div>

    </div>

    <ul class="sci">
        <li><a
                href="https://www.instagram.com/ankush_0kaxyap?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="><ion-icon
                    name="logo-instagram"></ion-icon></a></li>
        <li><ion-icon name="logo-youtube"></ion-icon></li>
        <li><ion-icon name="logo-facebook"></ion-icon></li>
    </ul>

    <!-- login box and register box -->
    <div class="login-popup" id="loginPopup">
        <div class="login-box">

            <span class="close-btn" onclick="closeLogin()">×</span>

            <!-- LOGIN FORM -->
            <div id="loginForm">
                <h2>Welcome Gamer 🎮</h2>

                <input type="email" id="loginEmail" placeholder="Email">
                <input type="password" id="loginPassword" placeholder="Password">

                <button onclick="loginUser()">Login</button>

                <p>
                    Don’t have an account?
                    <span onclick="showRegister()">Register</span>
                </p>
            </div>

            <!-- REGISTER FORM -->
            <div id="registerForm" style="display:none;">

                <span class="close-btn" onclick="closeLogin()">×</span>

                <h2>Create Account 🎮</h2>

                <input type="text" id="username" placeholder="Username">
                <input type="email" id="registerEmail" placeholder="Email">
                <input type="password" id="registerPassword" placeholder="Password">

                <button onclick="registerUser()">Register</button>

                <p>
                    Already have an account?
                    <span onclick="showLogin()">Login</span>
                </p>
            </div>

        </div>
    </div>

    <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
    <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js"></script>
    <script src="./js/script.js"></script>
</body>

</html>