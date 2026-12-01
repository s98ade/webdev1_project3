# web_dev_1_project_3
## AJAX app

**Author(s):** Sofia Ade

## Project plan

### Project idea
This project is an iteration of the AJAX application of the second project. The app is rebuilt with the jQuery library, adding a new feature by including extensible cards that load more information about the movie.

### Planned features
- Search field and type pulldown (as in the AJAX version)
- jQuery for selecting and creating DOM elements
- jQuery event handlers for the search form and the movie cards
- jQuery AJAX for the requests to the API
- cards including additional information about the movies, such as plot, director, genre and rating

### Wireframe
![Wireframe](img/wireframe_proj3.png)

## Web links
**Published application:** https://illustrious-profiterole-7d3945.netlify.app/
**Data source:** https://www.omdbapi.com/
**Library:** https://jquery.com/


## About the application
The application sends a request with the search text and the selected type to a Netlify function (netlify/function/myapp.js). The function adds the API key on the server, asks the API for the data and returns the JSON answer. The answer is saved into a variable and the movies are shown as cards. When the user clicks a card, a second request fetches the details of that movie and they slide open under the card. Clicking again closes them, and the details are not loaded twice.


## Technologies
- HTML5
- CSS
- JavaScript with jQuery 3.7.1
- REST API


## How to use the application
1. Type a movie or series title into the search field
2. Optionally choose a type from the pulldown.
3. Press **Search**
4. Title fade in as cards.
5. Click a card to see more details about the movie.


## Running the application locally
1. Clone the repository to your computer
```bash
git clone https://github.com/s98ade/webdev_1_project3.git
```
2. Open the project folder
3. Get a free API key from `https://www.omdbapi.com/apikey.aspx` and add `OMDB_API_KEY`
4. Open 'index.html' in a web browser (or use a live server extension in your IDE)


## Screenshots
![Screenshot](img/screenshot_3.png)


## Known issues / limitations
- No paginating, therefore results are limited to the page size
- Some titles don't have posters, so their cards only show text
- The free API key has a daily limit of 1000 requests
- The app probably doesn't work without the Netlify function, so it has to be run with netlify dev or from the published site


## Self-assessment and learning reflection
**What did I succeed in?**
- I rebuild the erlier AJAX app with jQuery, which made the code shorter and easier to read
- I added a new feature


**What was challenging?**
- Getting the Netlify function set up
- CSS is still not my favorite part


**What would I improve if I had more time?**
- Pagination
- Error handling
- better card detail presentation
- adding a favorites list saved in localStorage


**What did I learn about html, css, javascripting and dom scripting?**
- how to make the code cleaner and shorter by using jQUery
- using secrets to store keys and how to use a serverless function for that


**my self-assessed project grade:** 07/10


## Sources
- https://www.omdbapi.com/
- https://api.jquery.com/
- https://docs.netlify.com/build/functions/overview/


**Use of GenAI:**
AI has been used for the following tasks and purposes:

- creating CSS
- giving guidance and explanation when stuck in development and suggesting improvements
