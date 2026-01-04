<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Page</title>
    <link rel="stylesheet" href="css/login.css">
</head>
<body>
    <div class="loginform">
        <div class="inputgroup">
            <input type="text" id="txtUsername" required>
            <label for="txtUsername" id="lblUsername">USERNAME</label>
        </div>
        <div class="inputgroup topmarginlarge">
            <input type="password" id="txtPassword" required>
            <label for="txtPassword" id="lblPassword">PASSWORD</label>
        </div>
        <div class="divcallforaction topmarginlarge">
            <button class="btnlogin inactivecolor"  id="btnLogin"><b><b>LOGIN</b></b></button>
        </div>
    </div>
    <script src="js/jquery.js"></script>
    <script src="js/login1.js"></script>
</body>
</html>