BRAIN CHALLENGE - IWT ASSIGNMENT 2

FILES
- index.html       Game screens and structure
- style.css        Responsive visual design
- script.js        Questions, timer, answers and scoring
- save_score.php   Saves results to scores.json using PHP
- scores.json      Created automatically after the first saved result

RUN LOCALLY
1. Install XAMPP (or another PHP-enabled local server).
2. Copy the brain_challenge folder into XAMPP's htdocs folder.
3. Start Apache in the XAMPP Control Panel.
4. Open: http://localhost/brain_challenge/
5. Play the quiz. PHP saves scores in scores.json.
6. Ensure the folder is writable by the web server if score saving fails.

IMPORTANT
Opening index.html directly (file://) lets you play the front-end, but PHP score saving will not work.
Use a PHP-enabled server for the complete assignment.
To publish it, upload all files to a PHP-supported hosting provider and share the public index page URL.
