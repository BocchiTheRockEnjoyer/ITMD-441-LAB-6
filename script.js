function getData() {
    var mySelect = document.getElementById("dropdown");
    var errorDiv = document.getElementById("errorText");
    
    if (mySelect.value == "none") {
        errorDiv.innerHTML = "Error: Please pick a destination from the dropdown menu!";
        return;
    }

    errorDiv.innerHTML = "";
    var coords = mySelect.value.split(",");
    var lat = coords[0];
    var lng = coords[1];
    var urlToday = "https://api.sunrisesunset.io/json?lat=" + lat + "&lng=" + lng + "&date=today";
    fetch(urlToday)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.status == "OK") {
            document.getElementById("waitText1").style.display = "none";
            document.getElementById("dataToday").style.display = "block";
            document.getElementById("sun1").innerHTML = data.results.sunrise;
            document.getElementById("set1").innerHTML = data.results.sunset;
            document.getElementById("dawn1").innerHTML = data.results.dawn;
            document.getElementById("dusk1").innerHTML = data.results.dusk;
            document.getElementById("len1").innerHTML = data.results.day_length;
            document.getElementById("noon1").innerHTML = data.results.solar_noon;
            document.getElementById("zone1").innerHTML = data.results.timezone;
        } else {
            errorDiv.innerHTML = "There was a problem getting today's data";
        }
    })
    .catch(function(error) {
        errorDiv.innerHTML = "API Request failed: " + error;
    });

    var urlTomorrow = "https://api.sunrisesunset.io/json?lat=" + lat + "&lng=" + lng + "&date=tomorrow";
    fetch(urlTomorrow)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.status == "OK") {
            document.getElementById("waitText2").style.display = "none";
            document.getElementById("dataTomorrow").style.display = "block";
            document.getElementById("sun2").innerHTML = data.results.sunrise;
            document.getElementById("set2").innerHTML = data.results.sunset;
            document.getElementById("dawn2").innerHTML = data.results.dawn;
            document.getElementById("dusk2").innerHTML = data.results.dusk;
            document.getElementById("len2").innerHTML = data.results.day_length;
            document.getElementById("noon2").innerHTML = data.results.solar_noon;
            document.getElementById("zone2").innerHTML = data.results.timezone;
        } else {
            errorDiv.innerHTML = "There was a problem getting tomorrow's data";
        }
    })
    .catch(function(error) {
        errorDiv.innerHTML = "API Request failed: " + error;
    });
}