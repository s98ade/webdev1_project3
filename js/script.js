// Request to Netlify function, where it adds the secret API key
const API_URL = "/.netlify/functions/myapp";

// Build request address
function buildUrl(params) {
    params.apikey = API_KEY;
    return API_URL + "?" + $.param(params);
}

// Data request
function searchMovies(title, type) {
    const params = { s: title };
    if (type !== "") {
        params.type = type;
    }

    $("#status").text("Searching...");
    $("#results").empty();

    $.getJSON(buildUrl(params))
    .done(function (data) {
        // if nothing was found, Response set to "false"
        if (data.Response === "False") {
            $("#status").text(data.Error);
            return;
        }

        $("#status").text(data.totalResults + " results found. Click a card for more info.");

        // list of movies
        showMovies(data.Search);
    })
    .fail(function () {
        $("#status").text("Could not load data. Try again later.");
    })
}

// Show selected data on the page
function showMovies(movies) {
    // goes through the list one movie at a time
    $.each(movies, function(index, movie) {
        const card = $("<div>").addClass("card").attr("data-id", movie.imdbID);

        // when no poster, set to N/A
        if (movie.Poster !== "N/A") {
            card.append($("<img>").attr("src", movie.Poster).attr("alt", movie.Title));
        }

        card.append($("<h2>").text(movie.Title));
        card.append($("<p>").text(movie.Year + " (" + movie.Type + ")"));

        // creating empty box for movie details
        card.append($("<div>").addClass("details"));

        // hide details-box until clicked
        card.hide();
        $("#results").append(card);
        card.fadeIn(400);
    });
}

// Load details of one movie when card is clicked
function toggleDetails(card) {
    const details = card.find(".details");

    // if details are already loaded, open or close the box
    if (details.children().length > 0) {
        details.slideToggle(300);
        return;
    }

    // else make new AJAX request for that movie
    $.getJSON(buildUrl({ i: card.attr("data-id") }))
    .done(function(movie) {
        details.append($("<p>").text(movie.Plot));
        details.append($("<p>").text("Director: " + movie.Director));
        details.append($("<p>").text("Genre: " + movie.Genre));
        details.append($("<p>").text("ImDb rating: " + movie.imdbRating));
        details.slideDown(300);
    })
    .fail(function() {
        $("#status").text("Could not load the details. Try again later.");
    });
}

// wait until page is ready, then add event handlers with jQuery
$(document).ready(function() {
    $("#search-form").on("submit", function(event) {
        event.preventDefault();
        searchMovies($("#search-input").val().trim(), $("#type-select").val());
    });

    $("#results").on("click", ".card", function() {
        toggleDetails($(this));
    });
});