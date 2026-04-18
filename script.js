function updateContent() {
    let title = document.getElementById("titleInput").value;
    let desc = document.getElementById("descInput").value;

    console.log("Saving:", title, desc);

    localStorage.setItem("bannerTitle", title);
    localStorage.setItem("bannerDesc", desc);

    alert("Content Updated! Go to Home Page");
}