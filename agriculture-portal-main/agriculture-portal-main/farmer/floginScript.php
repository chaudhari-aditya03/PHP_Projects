<?php
session_start(); // Starting Session
$error = ''; // Variable To Store Error Message

require('../sql.php'); // DB Connection

if (isset($_POST['farmerlogin'])) {

    $farmer_email = $_POST['farmer_email'];
    $farmer_password = $_POST['farmer_password'];

    $farmerquery = "SELECT * FROM farmerlogin 
                    WHERE email='$farmer_email' 
                    AND password='$farmer_password'";

    $result = mysqli_query($conn, $farmerquery);
    $rowcount = mysqli_num_rows($result);

    if ($rowcount == 1) {

        // ✅ LOGIN SUCCESS
        $_SESSION['farmer_login_user'] = $farmer_email;

        // ✅ DIRECT DASHBOARD REDIRECT (NO OTP)
        header("Location: fprofile.php");
        exit();

    } else {
        $error = "Username or Password is invalid";
    }

    mysqli_close($conn);
}
?>
