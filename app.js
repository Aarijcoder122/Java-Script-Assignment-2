
// Chp 4

// Q:1

var fullname,lastname,commonname;

// Q:2

// legal name:

var fullname,lastname,middlename,commonname,initialname;

// illegal name:

var 1name,alert,prompt,my-name,First Name;

// Q:3

document.write("<b>Rules for naming JS variables</b><br><br><br><br>")
document.write("Variables names can only contain , numbers, $, and _. For example : $my_1stVariable<br>")
document.write("Variable must begin with a letter, $ or _. For example : $name, _name or name<br>")
document.write("variables names are case sensitive<br>")
document.write("Variables should not be JS keywords")

// Chp 5

// Q:1

var num1 = 3;
var num2 = 5;
document.write("Sum of 3 + 5 is ",  num1+num2 )

// Q:2

// for Subtraction:
var num1 = 3;
var num2 = 5;
document.write("Sum of 3 - 5 is ",  num1-num2 )

// for Multiplication:
var num1 = 3;
var num2 = 5;
document.write("Sum of 3 * 5 is ",  num1*num2 )

// For Division:
var num1 = 3;
var num2 = 5;
document.write("Sum of 3 / 5 is ",  num1/num2 )

// For Modulus:
var num1 = 3;
var num2 = 5;
document.write("Sum of 3 % 5 is ",  num1%num2 )

// Q:3

// (a)
var a;

// (b)
document.write("Variable after value declaration is: ?? <br> ")

// (c)
a=5;

// (d)
document.write("Initial Value: ",a,"<br>")

// (e)
a++;

// (f)
document.write("Value after increement is: ",a,"<br>")

// (g)
var b=7

// (h)
document.write("Value after addition: ",a+b,"<br>")

// (i)
a--

// (j)
document.write("Value after decreement is : ",a+b,"<br>")

// (k)
var d = a+b/3;

// (l)
document.write("The remainder is: ",d,"<br>")

// Q:4

var ticket_price = 600;
document.write("Total cost to buy 5 tickets is ",ticket_price*5,"PKR<br>")

// Q:5

document.write("Table of 4 <br>")
var t = 4
document.write("4x1=",t*1,"<br>")
document.write("4x2=",t*2,"<br>")
document.write("4x3=",t*3,"<br>")
document.write("4x4=",t*4,"<br>")
document.write("4x5=",t*5,"<br>")
document.write("4x6=",t*6,"<br>")
document.write("4x7=",t*7,"<br>")
document.write("4x8=",t*8,"<br>")
document.write("4x9=",t*9,"<br>")
document.write("4x10=",t*10,"<br>")

// Q:6

var celcius = 25;
var Fahrenheit=((celcius * 9/5) + 32)

document.write(celcius, "C is ", Fahrenheit,"F <br>"  )

var Fahrenheit2 = 70;
var celcius2 = ((Fahrenheit2-32)*5/9)

document.write(Fahrenheit2,"F is ", celcius2,"is C" )

// Q:7

document.write("<b>Shopping Cart </b><br><br><br><br>")
var num1 =650;
var num2 =3;
var num3 =100;
var num4 =7;
var num5 =100;
document.write("Price of item 1 is ",num1,"<br>")
document.write("Quantity Of item 1 is ",num2,"<br>")
document.write("Price of item 2 is ",num3,"<br>")
document.write("Quantity Of item 2 is ",num4,"<br>")
document.write("Shipping charges ",num5,"<br><br><br>")
document.write("Total cost of your order is ",num1+num2+num3+num4+num5)

// Q:8

document.write("<b>Marks Sheet</b><br><br><br><br>")
var total_marks = 980;
var marks_obtained = 804;

document.write("Total marks: ",total_marks,"<br>")
document.write("Marks obatined: ",marks_obtained,"<br>")
document.write("Percentage: ",marks_obtained/total_marks*100,"<br>")

// Q:9

document.write("<b>Currency in PKR</b><br><br><br>")
var dollar = 104.80;
var riyal = 28;
document.write("Total Currency in PKR: ",dollar*10+riyal*25,)

// Q:10

var a = 1;
document.write(a+5*10/2)

// Q:11

document.write("<b>Age Calculator</b><br><br><br><br>")
var current_year = 2016;
var birth_year = 1992;
document.write("Current year: ",current_year,"<br>")
document.write("Birth year: ",birth_year,"<br>")
document.write("Your Age is ",current_year-birth_year,) 

// Q:12

var radius = 20;
document.write("<b>The Geometrizer</b><br><br><br>")
document.write("Radius of a circle: ",radius,"<br>")
document.write("The circumference is: ",2*3.142*radius,"<br>")
document.write("The area is: ",3.142*radius*radius,)

// Q:13

document.write("<b>Lifetime Supply Calculator</b><br><br><br><br>")
var current_age = 15;
var maximum_age = 65;
var snacks_per_day = 3;
var snacks_per_life = 50;
document.write("Favourite Snack: Fries<br>")
document.write("Current Age: ",current_age,"<br>")
document.write("Estimated Maximum Age: ",maximum_age,"<br>")
document.write("Amount of Snacks per day: ",snacks_per_day,"<br>")
document.write("You will need ",snacks_per_life*snacks_per_day ," choclate chip to last you until the ripe old age of ",maximum_age)
