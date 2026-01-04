<?php 
$path=$_SERVER['DOCUMENT_ROOT'];
require_once $path."/attendence apps/database/database.php";
class Faculty_Detials
{
    public function verifyUser($dbo,$un,$pw)
    {
        $rv=["Id"=>-1,"status"=>"ERROR"];
        $c="select Id,Password from Faculty_Detials where User_Name=:un";
        $s=$dbo->conn->prepate($c);
        try{
            $s->exicute([":un"=>$un]);
            if($s->rowCount()>0)
            {
                $result=$s->fetchAll(PDO::FETCH_ASSOC)[0];
                if($result["Password"]==$pw)
                {
                    //all ok
                    $rv=["Id"=>$result['Id'],"status"=>"ALL OK"];
                }
                else
                {
                    //pw does not match
                    $rv=["Id"=>$result['Id'],"status"=>"Wrong Password"];
                }
            }
            else{
                //username does not exixt
                $rv=["Id"=>-1,"status"=>"USER_NAME DOES NOT EXIST"];
            }
        }
        catch(PDOException $e)
        {

        }
        return $rv;
    }
}
?>