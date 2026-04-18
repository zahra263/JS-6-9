 // chapter 6 to 9 // 
  // P1 //   
   var a = 10;

    document.write("Result:<br>");
    document.write("The value of a is: " + a + "<br>");
    document.write("----------------------------------<br><br>");

    // ++a // 
    document.write("The value of ++a is: " + (++a) + "<br>");
    document.write("Now the value of a is: " + a + "<br><br>");

    // a++ //
    document.write("The value of a++ is: " + (a++) + "<br>");
    document.write("Now the value of a is: " + a + "<br><br>");

    // --a //
    document.write("The value of --a is: " + (--a) + "<br>");
    document.write("Now the value of a is: " + a + "<br><br>");

    // a-- //
    document.write("The value of a-- is: " + (a--) + "<br>");
    document.write("Now the value of a is: " + a + "<br>");

    // P2 // 

      var a = 2, b = 1;

    document.write("a is " + a + "<br>");
    document.write("b is " + b + "<br><br>");

    document.write("Result:<br>");

    var result = --a - --b + ++b + b--;

    document.write("The result is: " + result + "<br><br>");

    document.write("The value of a is: " + a + "<br>");
    document.write("The value of b is: " + b + "<br>");

    // P3 //

     var name = prompt("Enter your name:");
    document.write("Hello " + name + "! Welcome ");

    // P4 // 

     var num = prompt("Enter a number for table:");

    if (num === "" || num === null) {
        num = 5};
    

    document.write("<h3>Table of " + num + "</h3>");

    for (var i = 1; i <= 10; i++) {
        document.write(num + " x " + i + " = " + (num * i) + "<br>")};

        // P5 //

     // Subject names //
    var sub1 = prompt("Enter first subject:");
    var sub2 = prompt("Enter second subject:");
    var sub3 = prompt("Enter third subject:");

    // Total marks //
    var totalMarks = 100;

    // Obtained marks //
    var marks1 = +prompt("Enter marks for " + sub1);
    var marks2 = +prompt("Enter marks for " + sub2);
    var marks3 = +prompt("Enter marks for " + sub3);

    // Calculations //
    var totalObtained = marks1 + marks2 + marks3;
    var total = totalMarks * 3;
    var percentage = (totalObtained / total) * 100;

    // Output //
    document.write("<h3>Marks Sheet</h3>");
    document.write(sub1 + ": " + marks1 + "<br>");
    document.write(sub2 + ": " + marks2 + "<br>");
    document.write(sub3 + ": " + marks3 + "<br><br>");

    document.write("Total Marks: " + total + "<br>");
    document.write("Obtained Marks: " + totalObtained + "<br>");
    document.write("Percentage: " + percentage.toFixed(2) + "%");
    
    let sub1 = parseFloat(prompt("Enter marks of Subject 1:"));
    let sub2 = parseFloat(prompt("Enter marks of Subject 2:"));

    // Calculations //
    let total = sub1 + sub2;
    let percentage = (total / 200) * 100;

    // Display result in table //
    document.write("<table border='1' cellpadding='10'>");
    document.write("<tr><th>Subject 1</th><th>Subject 2</th><th>Total</th><th>Percentage</th></tr>");
    document.write("<tr>");
    document.write("<td>" + sub1 + "</td>");
    document.write("<td>" + sub2 + "</td>");
    document.write("<td>" + total + "</td>");
    document.write("<td>" + percentage.toFixed(2) + "%</td>");
    document.write("</tr>");
    document.write("</table>");
    