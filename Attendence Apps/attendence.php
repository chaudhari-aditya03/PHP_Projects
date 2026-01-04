<?php 
session_start();
if(isset($_SESSION["current_user"]))
{

}
else{
    header("location:"."/Attendence Apps/login.php");
    die();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Hello</h1>
    <button id ="btnlogout">LOGOUT</button>
    <script src="js/jquery.js"></script>
    <script src="js/logout.js"></script></script>
</body>
</html>