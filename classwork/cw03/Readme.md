## webgis-jmarindi
### Author: Jesus Marin Diaz

This is an interactive page that adds up the trail segment distances and uses a temperature threshold to build a station report when you click the button.

Break 1: I had this problem from the start because the defer was missing, so the button did not work and an error appeared.

Break 2: A second button was created, and the calculation did not run on either of the two buttons.

Break 3: In this case no error appears, but there is still a bug, because the Number() function turns the value into a number, and without it the value is only a string. So when I changed the hours, the result did not use numeric addition and just attached a digit to the number I entered. For example, 7 should become 8 (because the operation is +1), but the result is 71 instead.
