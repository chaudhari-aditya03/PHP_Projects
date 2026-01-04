<?php
$path=$_SERVER['DOCUMENT_ROOT'];
require_once $path."/Attendence Apps/database/database.php";
require_once $path."/Attendence Apps/database/FacultyDetails.php";
$action=$_REQUEST["action"];
if(!empty($action))
{
    if($action=="verifyUser")
    {
        $un=$_POST["user_name"];
        $pw=$_POST["password"];
        $rv=["un"=>$un,"pw"=>$pw];
        echo json_encode($rv);
        $dbo=new Database();
        $fdo=new Faculty_Detials();
        $rv=$fdo->verifyUser($dbo,$un,$pw);
        if($rv['status']=="ALL OK")
        {
            session_start();
            $SESSION['current_user']=$rv['Id'];
        }
        echo json_encode($rv);
    }
}
?>