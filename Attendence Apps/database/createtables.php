<!-- http://localhost/attendence apps/database/createtables.php -->
<?php
$path=$_SERVER['DOCUMENT_ROOT'];
require_once $path."/attendence apps/database/database.php";
function clearTable($dbo, $tabName)
{
  $c = "delete from :tabname";
  $s = $dbo->conn->prepare($c);
  try {
    $s->execute([":tabname" => $tabName]);
  } catch (PDOException $oo) {
  }
}
$dbo=new Database();
$a1="create table Student_Detials(Id int primary key,Roll_number varchar(10),Student_Name varchar(100))";
 $st=$dbo->conn->prepare($a1);
 try{
 $st->execute();
 echo("<br>Student_Detials Sucesfully created");
 }
catch(PDOException $o)
{
 echo("<br>Student_Detials Not Created");   
}
$a1="create table Course_Detials(Id int primary key,Course_Code varchar(10),Course_Title varchar(20),Credit int)";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Course_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Course_Detials Not Created");   
}
$a1="create table Faculty_Detials(Id int primary key,User_Name varchar(20),
Password varchar(20),Faculty_Name varchar(20))";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Faculty_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Faculty_Detials Not Created");   
}
$a1="create table Session_Detials(Id int primary key,Year int,
Term varchar(50),unique(Year,Term))";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Session_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Session_Detials Not Created");   
}
$a1="create table Course_Registration_Detials(Student_id int,
Course_id int,
Session_id int,
primary key(Student_id,Course_id,Session_id))";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Course_Registration_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Course_Registration_Detials Not Created");   
}
$a1="create table Course_Allowtment_Detials(Faculty_id int,
Course_id int,
Session_id int,
primary key(Faculty_id,Course_id,Session_id))";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Course_Allowtment_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Course_Allowtment_Detials Not Created");   
}
$a1="create table Attendance_Detials(Faculty_id int,Student_id int,
Course_id int,
Session_id int,
on_date date,
status varchar(50),
primary key(Faculty_id,Course_id,Session_id,Student_id,on_date,status))";
$st=$dbo->conn->prepare($a1);
try{
$st->execute();
echo("<br>Attendance_Detials Sucesfully created");
}
catch(PDOException $o)
{
 echo("<br>Attendance_Detials Not Created");   
}
$a1 = "insert into Student_Detials(Id,Roll_number,Student_Name)values
(1,'A1','Barawkar Pushkar Hiraman'),
(2,'A2','Chaudhari Aditya Bapusaheb'),
(3,'A3','Dighe Mukesh Nandu'),
(4,'A4','Dighe Pratiksha Dattatray'),
(5,'A5','Kothawal Vedant Arun'),
(6,'A6','Sonawane Shravani Shivaji'),
(7,'A7','Shinde Nikita Madhukar'),
(8,'A8','Shinde Tejal Gorakshanath'),
(9,'A9','Thorat Samiksha Sunil'),
(10,'A10','Waman Pratiksha Shanjay')";
$st = $dbo->conn->prepare($a1);
try{
$st->execute();
} catch (PDOException $o) 
{
   echo ("<br>duplicate entry");
}
$a1= "insert into Faculty_Detials
(Id,User_Name,Password,Faculty_Name)
values
(1,'abc','123','Mahale Mam'),
(2,'def','123','Abhale Madam'),
(3,'ghi','123','Dalvi Sir'),
(4,'jkl','123','Deshmukh Mam'),
(5,'mno','123','Satpute Mam'),
(6,'pqr','123','Pansare Mam')";
$st= $dbo->conn->prepare($a1);
try {
 $st->execute();
} catch (PDOException $o) {
 echo ("<br>duplicate entry");
}
$a1= "insert into Session_Detials
(id,year,term)
values
(1,2023,'SEMESTER I (MAR/APR)'),
(2,2023,'SEMESTER II (OCT/NOV)')";
$st= $dbo->conn->prepare($a1);
try {
$st->execute();
} catch (PDOException $o) {
  echo ("<br>duplicate entry");
}
$a1 = "insert into Course_Detials
(id,Course_Code,Course_Title,Credit)
values
  (1,'Database management system','CO321',2),
  (2,'Statistics','CO215',3),
  (3,'Data Science and Machine Learning','CS112',4),
  (4,'ARTIFICIAL INTELLIGENCE','CS670',4),
  (5,'EMBEDDED SYSTEM AND DESIGN ','CO432',3),
  (6,'COMPUTER NETWORKING ','CS673',1)";
$st= $dbo->conn->prepare($a1);
try {
$st->execute();
} catch (PDOException $o) {
  echo ("<br>duplicate entry");
}
// //if any record already there in the table delete them
// clearTable($dbo, "course_registration");
$a1 = "insert into Course_Registration_Detials
  (Student_id,Course_id,Session_id)values(:sid,:cid,:sessid)";
$st = $dbo->conn->prepare($a1);
//iterate over all the 24 students
//for each of them chose max 3 random courses, from 1 to 6
for ($i = 1; $i <= 10; $i++) 
{
  for ($j = 0; $j < 3; $j++) 
  {
    $cid = rand(1, 6);
    try {
      $st->execute([":sid" => $i, ":cid" => $cid, ":sessid" => 1]);
      } 
        catch (PDOException $pe) {}
    $cid = rand(1, 6);
    try {
      $st->execute([":sid" => $i, ":cid" => $cid, ":sessid" => 2]);
    } 
    catch (PDOException $pe) {}
  }
}
//if any record already there in the table delete them
clearTable($dbo,"Course_Allowtment_Detials");
$a1= "insert into Course_Allowtment_Detials(Faculty_id,Course_id,Session_id)values(:fid,:cid,:sessid)";
$st = $dbo->conn->prepare($a1);
for ($i = 1; $i <= 6; $i++) 
{
  for ($j = 0; $j < 2; $j++) 
  {
    $cid = rand(1, 6);
    try {
      $st->execute([":fid" => $i, ":cid" => $cid, ":sessid" => 1]);
    } catch (PDOException $pe) {}
    $cid = rand(1, 6);
    try {
      $st->execute([":fid" => $i, ":cid" => $cid, ":sessid" => 2]);
    } catch (PDOException $pe) {}
  }
}
?>