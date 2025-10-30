document.addEventListener("DOMContentLoaded", () => {

    const change = document.getElementById('add');
    change.addEventListener("click", () => {
        // change.textContent = "Cancel Request";
        change.textContent = change.textContent === "Add Friend" ? "Cancel Request" : "Add Friend";
    })

    //function for remove button
    const remove = document.getElementById('remove');

    let data = async () => {

        let response = await fetch("https://randomuser.me/api/");
        let fetchData = await response.json();

        //getting user data
        let user = fetchData.results[0];
        let userName = `${user.name.first}`;
        let imageURL = user.picture.large;
        //change image
        const changeImg = document.getElementById('img-link');
        changeImg.src = imageURL;

        //change username
        const changeName = document.querySelector('h1');
        changeName.textContent = userName;
    }

    remove.addEventListener("click", data);
});

