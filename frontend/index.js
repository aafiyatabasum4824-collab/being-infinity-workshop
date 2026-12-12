
var users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

var curId = 0;

var userName = document.getElementById("user-Name");
var userGender = document.getElementById("user-Gender");
var userImage = document.getElementById("userImage");

function updateUser() {
    userName.innerText = users[curId].name;
    userGender.innerText = users[curId].gender;
    userImage.src = users[curId].image;
}

function toggleUser() {
    curId = 1 - curId;
    updateUser();
}

function randomUser() {
    fetch('https://randomuser.me/api/')
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Network response was not OK");
            }
            return response.json();
        })
        .then(function(data) {
            var random = data.results[0];

            userImage.src = random.picture.large;
            userGender.innerText = random.gender;
            userName.innerText =
                random.name.first + " " + random.name.last;
        })
        .catch(function(error) {
            console.log('Error fetching random user:', error);
        });
}
